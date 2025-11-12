import { Injectable, computed, signal, OnDestroy, inject, NgZone } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaymentsFacade } from '@trexis/business-payments-sdk';
import { PaymentRequest } from '@trexis/domain-payment-models';
import moment from 'moment-timezone';
import { TxbToastService } from '@trexis/ui-sdk';
import { firstValueFrom, take } from 'rxjs';

export interface MoveMoneyPayload {
  toAccountId: string;
  fromAccountId: string;
  amount: number;
  date: string; // ISO
  memo?: string;
}

export type FlowMode = 'wizard' | 'confirm' | 'success';

@Injectable()
export class MoveMoneyFlowService implements OnDestroy {
  // Wizard steps 0..3 (To, From, Amount, Date)
  current = signal(0);
  maxVisited = signal(0);

  // Mode for confirm/success screens
  mode = signal<FlowMode>('wizard');

  form: FormGroup;

  // Extended state per integration guide
  selectedToAccount = signal<any | null>(null);
  selectedFromAccount = signal<any | null>(null);
  consentRequired = signal(false);
  disclosureItems = signal<string[]>([]);
  signedPayment = signal<{ digitalSignature: string; idempotencyKey: string } | null>(null);
  paymentDetailsForSigning = signal<PaymentRequest | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  private zone = inject(NgZone);

  // Manual entry sub-flow
  manualMode = signal<'none' | 'to-manual' | 'to-type' | 'from-type'>('none');
  manualStep = signal<1 | 2 | 3 | 4>(1);
  pendingTypeTarget = signal<'to' | 'from' | null>(null);
  needsTypeUpdate = signal<{ to?: boolean; from?: boolean }>({});

  // ACH Date restrictions
  todayDate = signal(new Date());
  blackoutDates = signal<Date[]>([]);
  disabledDays = signal<number[]>([]);
  disabledDates = signal<Date[]>([]);
  cutoffTime = signal('17:00');
  timezone = signal('America/New_York');
  isShiftedTimeZone = signal(false);
  private cutoffInterval: any = null;

  private toast = inject(TxbToastService);

  constructor(private fb: FormBuilder, private payments: PaymentsFacade) {
    this.form = this.fb.group({
      toAccountId:   ['', Validators.required],
      fromAccountId: ['', Validators.required],
      amount:        [null, [Validators.required, Validators.min(0.01)]],
      date:          [null, Validators.required],
      memo:          [''],

      // Manual entry (legal name & account)
      firstName:       [''],
      lastName:        [''],
      businessName:    [''],
      routingNumber:   [''],
      accountNumber:   [''],

      // Category/Type (also used for missing metadata on externals)
      accountType:     [''],
      accountCategory: [''],

      terms:       [false],
      agreement:   [false],
      disclosures: this.fb.array([])
    });

    // Signals for form controls (so computeds can react)
    this.amountSig = toSignal(this.form.get('amount')!.valueChanges, { initialValue: this.form.get('amount')!.value });
    this.dateIsoSig = toSignal(this.form.get('date')!.valueChanges, { initialValue: this.form.get('date')!.value });
    this.toIdSig = toSignal(this.form.get('toAccountId')!.valueChanges, { initialValue: this.form.get('toAccountId')!.value });
    this.fromIdSig = toSignal(this.form.get('fromAccountId')!.valueChanges, { initialValue: this.form.get('fromAccountId')!.value });
    this.termsSig = toSignal(this.form.get('terms')!.valueChanges, { initialValue: this.form.get('terms')!.value });
    this.agreementSig = toSignal(this.form.get('agreement')!.valueChanges, { initialValue: this.form.get('agreement')!.value });
    this.disclosuresSig = toSignal((this.form.get('disclosures') as FormArray).valueChanges, { initialValue: [] });
  }

  // Navigation
  next() {
    const nxt = Math.min(this.current() + 1, 3);
    this.current.set(nxt);
    this.maxVisited.set(Math.max(this.maxVisited(), nxt));
  }
  prev() { this.current.set(Math.max(this.current() - 1, 0)); }
  jump(i: number) { if (i <= this.maxVisited()) this.current.set(i); }

  backFromConfirm() { this.mode.set('wizard'); this.current.set(3); }
  completeSuccess() { this.mode.set('success'); }


  // Derived formatters
  amountPreview = computed(() => {
    const raw = this.amountSig();
    const v = this.parseAmount(raw as any);
    if (!v || v <= 0) return '';
    return new Intl.NumberFormat('en-US', { style:'currency', currency:'USD' }).format(v);
  });

  toPreview = computed(() => {
    const acc = this.selectedToAccount();
    if (acc) {
      // For manual entries, show account type + last 4 of account number
      if (acc.location === 'manual') {
        const type = acc.externalAccountType || this.form.value.accountType || 'Account';
        const acctNum = acc.accountNumber || this.form.value.accountNumber || '';
        const last4 = acctNum ? String(acctNum).slice(-4) : '';
        return last4 ? `${type} ...${last4}` : type;
      }
      
      const name = acc.accountName || acc.title || acc.name || acc.businessName || '';
      const last4 = acc.maskedNumber || (acc.number ? String(acc.number).slice(-4) : (acc.accountNumber ? String(acc.accountNumber).slice(-4) : ''));
      const ending = last4 ? `…${last4}` : '';
      return [name, ending].filter(Boolean).join(' ');
    }
    const id = this.toIdSig() as string;
    return id || '';
  });

  fromPreview = computed(() => {
    const acc = this.selectedFromAccount();
    if (acc) {
      const name = acc.accountName || acc.title || acc.name || acc.businessName || '';
      const last4 = acc.maskedNumber || (acc.number ? String(acc.number).slice(-4) : (acc.accountNumber ? String(acc.accountNumber).slice(-4) : ''));
      const ending = last4 ? `…${last4}` : '';
      return [name, ending].filter(Boolean).join(' ');
    }
    const id = this.fromIdSig() as string;
    return id || '';
  });

  datePreview = computed(() => {
    const raw = this.dateIsoSig() as unknown;
    if (!raw) return '';
    
    // Don't show if it's the default today date and user hasn't visited the date step
    const isDefaultToday = raw === this.todayIso();
    const hasVisitedDate = this.maxVisited() >= 3;
    if (isDefaultToday && !hasVisitedDate) return '';
    
    let d: Date | null = null;
    if (raw instanceof Date) {
      d = raw;
    } else if (typeof raw === 'string') {
      const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        const y = Number(m[1]);
        const mo = Number(m[2]);
        const dd = Number(m[3]);
        if (Number.isFinite(y) && Number.isFinite(mo) && Number.isFinite(dd)) {
          d = new Date(y, mo - 1, dd);
        }
      }
      if (!d) {
        const tryDate = new Date(raw);
        if (!isNaN(tryDate.getTime())) d = tryDate;
      }
    }
    if (!d) return '';
    return new Intl.DateTimeFormat('en-US', { month:'long', day:'numeric', year:'numeric' }).format(d);
  });

  titleParts = computed(() => {
    if (this.mode() === 'confirm') return { pre:'Please ', strong:'confirm', post:' transfer details below' };
    if (this.mode() === 'success') return { pre:'', strong:'Success', post:'' };
    switch (this.current()) {
      case 0: return { pre:'Which account is the money going ',   strong:'to',   post:'?' };
      case 1: return { pre:'Which account is the money coming ',  strong:'from', post:'?' };
      case 2: return { pre:'How much would you like to ',         strong:'send', post:'?' };
      case 3: return { pre:'Which day would you like to ',        strong:'send', post:'?' };
      default: return { pre:'', strong:'', post:'' };
    }
  });

  showStepper = computed(() => this.mode() !== 'success');

  getPayload(): MoveMoneyPayload {
    const { toAccountId, fromAccountId, amount, date, memo } = this.form.getRawValue();
    return {
      toAccountId: String(toAccountId),
      fromAccountId: String(fromAccountId),
      amount: Number(amount),
      date: String(date),
      memo: (memo ?? '') || undefined
    };
  }

  private todayIso(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  private toYmd(value: unknown): string {
    if (!value) return this.todayIso();
    if (typeof value === 'string') {
      if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
      const d = new Date(value);
      if (!isNaN(d.getTime())) {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
      }
      return this.todayIso();
    }
    if (value instanceof Date) {
      const d = value;
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }
    return this.todayIso();
  }

  // Selection helpers to keep services and form in sync
  setSelectedTo(account: any) {
    if (!account) return;
    this.selectedToAccount.set(account);
    this.form.patchValue({ toAccountId: account.id ?? account.number ?? String(account) });
  }
  setSelectedFrom(account: any) {
    if (!account) return;
    this.selectedFromAccount.set(account);
    this.form.patchValue({ fromAccountId: account.id ?? account.number ?? String(account) });
  }

  // Validation helpers
  validateAmount(): boolean {
    const amountNum = this.parseAmount(this.form.value.amount as any);
    const from = this.selectedFromAccount();
    
    if (!amountNum || amountNum <= 0) {
      this.toast.error('Amount must be greater than $0.00');
      return false;
    }
    
    const paymentType = this.determinePaymentType();
    const minAmount = paymentType === 'ACH_TRANSFER' ? 1.00 : 0.01;
    if (amountNum < minAmount) {
      this.toast.error(`Minimum transfer amount is $${minAmount.toFixed(2)}`);
      return false;
    }
    
    const available = from?.balances?.availableBalance ?? from?.balances?.available;
    if (typeof available === 'number' && amountNum > available) {
      const formattedBalance = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(available);
      this.toast.error(`Amount exceeds available balance of ${formattedBalance}`);
      return false;
    }
    
    this.error.set(null);
    return true;
  }

  determinePaymentType(): 'INTERNAL_TRANSFER' | 'ACH_TRANSFER' {
    const to = this.selectedToAccount();
    const from = this.selectedFromAccount();
    // Only INTERNAL_TRANSFER if BOTH accounts are explicitly internal
    const toLocation = (to?.location ?? 'INTERNAL').toUpperCase();
    const fromLocation = (from?.location ?? 'INTERNAL').toUpperCase();
    const bothInternal = toLocation === 'INTERNAL' && fromLocation === 'INTERNAL';
    return bothInternal ? 'INTERNAL_TRANSFER' : 'ACH_TRANSFER';
  }

  // ============================================
  // ACH DATE SELECTION & BLACKOUT LOGIC
  // ============================================

  async loadBlackoutDates(): Promise<void> {
    try {
      const resp: any = (this.payments as any).getAchBlackoutDates?.(false);
      if (resp && resp.subscribe) {
        await new Promise<void>((resolve) => {
          resp.subscribe({
            next: (r: any) => {
              const data = r?.data?.getACHBlackoutDatesAndTime;
              const disabled = data?.disabledDates ?? [];
              // Parse blackout dates - add T00:00:00 to prevent UTC conversion
              this.blackoutDates.set(disabled.filter(Boolean).map((s: string) => new Date(s + 'T00:00:00')));
              const cut = data?.achCutOffTime;
              if (cut?.disabledFromTime) this.cutoffTime.set(cut.disabledFromTime);
              if (cut?.timezone) this.timezone.set(cut.timezone);
              resolve();
            },
            error: () => resolve()
          });
        });
      }
    } catch {
      // Fallback to defaults on error
      this.timezone.set('America/New_York');
      this.cutoffTime.set('17:00');
      this.blackoutDates.set([]);
    }
  }

  /** Called when user enters Step 4 (Date) */
  async onEnterDateStep(): Promise<void> {
    const paymentType = this.determinePaymentType();
    
    if (paymentType === 'INTERNAL_TRANSFER') {
      // Clear all ACH restrictions
      this.disabledDays.set([]);
      this.disabledDates.set([]);
      this.stopCutoffTimer();
      // Don't auto-select date - let user choose
      
    } else if (paymentType === 'ACH_TRANSFER') {
      // Load and apply ACH restrictions
      this.loading.set(true);
      try {
        await this.loadBlackoutDates();
        this.applyACHRestrictions();
        this.startCutoffTimer();
        // Only auto-advance if current selection is invalid, don't auto-select if null
      } catch (err) {
        console.error('Failed to load ACH restrictions', err);
      } finally {
        this.loading.set(false);
      }
    }
  }

  /** Apply all ACH restrictions (weekends, blackouts, cutoff) */
  private applyACHRestrictions(): void {
    // 1. Disable weekends (0 = Sunday, 6 = Saturday)
    this.disabledDays.set([0, 6]);
    
    // 2. Set blackout dates
    this.disabledDates.set([...this.blackoutDates()]);
    
    // 3. Check cutoff time for today
    const deviceTime = moment();
    const coreTime = deviceTime.clone().tz(this.timezone());
    this.compareDeviceTimeCoreTime(deviceTime, coreTime);
    
    // 4. Auto-advance to next valid business day if needed
    this.setNextAvailableDate();
  }

  /** Check if current time is past cutoff */
  private compareDeviceTimeCoreTime(deviceTime: moment.Moment, coreTime: moment.Moment): void {
    const coreDateStr = coreTime.format('YYYY-MM-DD');
    const cutoffMoment = moment.tz(
      `${coreDateStr} ${this.cutoffTime()}`,
      this.timezone()
    );
    
    if (deviceTime.isAfter(cutoffMoment)) {
      // Past cutoff in bank timezone
      this.checkIsShiftedTimeZone(deviceTime, coreTime, true);
      this.stopCutoffTimer();
      
    } else if (deviceTime.isBefore(cutoffMoment)) {
      // Before cutoff in bank timezone
      this.checkIsShiftedTimeZone(deviceTime, coreTime, false);
    }
  }

  /** Handle timezone shifts (e.g., user in Tokyo, bank in NYC) */
  private checkIsShiftedTimeZone(
    deviceTime: moment.Moment,
    coreTime: moment.Moment,
    isAfter: boolean
  ): void {
    const todayInCoreZone = coreTime.format('YYYY-MM-DD');
    
    if (isAfter) {
      // Case 1: Past cutoff in bank timezone
      // Disable the bank's "today" (cutoff passed)
      const alreadyDisabled = this.blackoutDates().some(d =>
        moment(d).isSame(coreTime, 'day')
      );
      
      if (!alreadyDisabled) {
        this.blackoutDates.update(dates => [
          ...dates,
          new Date(todayInCoreZone + 'T00:00:00')
        ]);
        this.disabledDates.set([...this.blackoutDates()]);
      }
      
      // Check if device date has moved ahead
      if (deviceTime.date() > coreTime.date()) {
        this.isShiftedTimeZone.set(true);
      }
      
    } else {
      // Case 2: Before cutoff BUT device date ahead of core date
      if (deviceTime.date() > coreTime.date()) {
        // User cannot select bank's "today" because device is already tomorrow
        this.todayDate.set(new Date(deviceTime.format('YYYY-MM-DD')));
        const currentFormDate = this.form.value.date;
        if (!currentFormDate || moment(currentFormDate).isBefore(this.todayDate(), 'day')) {
          this.form.patchValue({ date: this.todayDate() });
        }
        this.isShiftedTimeZone.set(true);
      }
    }
  }

  /** Find next available business day (skip weekends & blackouts) */
  private setNextAvailableDate(): void {
    const currentDate = this.form.value.date;
    
    // Don't auto-select if no date is set - let user choose
    if (!currentDate) return;
    
    // Check if current selected date is valid
    const isBlackout = this.blackoutDates().some(d =>
      moment(d).isSame(currentDate, 'day')
    );
    const isWeekend = [0, 6].includes(moment(currentDate).day());
    
    // Only auto-advance if currently selected date became invalid
    if (isBlackout || isWeekend) {
      // Find next valid date
      let candidate = moment(currentDate);
      let found = false;
      let maxIterations = 30; // Safety limit
      
      while (!found && maxIterations-- > 0) {
        // Check 1: Is it a weekend?
        const isWeekend = [0, 6].includes(candidate.day());
        
        // Check 2: Is it a blackout date?
        const isBlackout = this.blackoutDates().some(d => 
          moment(d).isSame(candidate, 'day')
        );
        
        if (!isWeekend && !isBlackout) {
          // ✅ Found valid date!
          this.form.patchValue({ date: candidate.toDate() });
          found = true;
        } else {
          // ❌ Invalid - try next day
          candidate.add(1, 'day');
        }
      }
    }
  }

  /** Start cutoff timer - checks every minute if past cutoff */
  private startCutoffTimer(): void {
    this.stopCutoffTimer();
    this.handleTodayCutoff();
    
    this.cutoffInterval = setInterval(() => {
      this.handleTodayCutoff();
    }, 60 * 1000); // Check every minute
  }

  /** Real-time cutoff check (runs every minute) */
  private handleTodayCutoff(): void {
    const paymentType = this.determinePaymentType();
    
    if (paymentType === 'ACH_TRANSFER') {
      const deviceTime = moment();
      const coreTime = deviceTime.clone().tz(this.timezone());
      
      this.compareDeviceTimeCoreTime(deviceTime, coreTime);
      
      // Reapply restrictions
      this.disabledDays.set([0, 6]);
      this.disabledDates.set([...this.blackoutDates()]);
      
      // Auto-advance if current selection is now invalid
      this.setNextAvailableDate();
      
    } else {
      // Internal transfer - clear restrictions
      this.stopCutoffTimer();
      this.disabledDays.set([]);
      this.disabledDates.set([]);
    }
  }

  /** Stop cutoff timer */
  private stopCutoffTimer(): void {
    if (this.cutoffInterval) {
      clearInterval(this.cutoffInterval);
      this.cutoffInterval = null;
    }
  }

  /** Cleanup on service destroy */
  ngOnDestroy(): void {
    this.stopCutoffTimer();
  }

  isDateValid(dateIso: string | null): boolean {
    if (!dateIso) return false;
    const date = new Date(dateIso);
    if (this.determinePaymentType() !== 'ACH_TRANSFER') return true;
    const day = date.getDay();
    if (day === 0 || day === 6) return false; // weekends
    if (this.blackoutDates().some(d => d.toDateString() === date.toDateString())) return false;

    // cutoff when today
    const today = new Date(); today.setHours(0,0,0,0);
    const sel = new Date(date); sel.setHours(0,0,0,0);
    if (sel.getTime() === today.getTime()) {
      const now = new Date();
      const [h, m] = this.cutoffTime().split(':').map(Number);
      const cutoff = new Date(); cutoff.setHours(h || 17, m || 0, 0, 0);
      if (now > cutoff) return false;
    }
    return true;
  }

  // Prepare and switch to confirm (sign payment and set consent flags)
  async goToConfirm(): Promise<void> {
    // Validate amount before proceeding
    if (!this.validateAmount()) return;

    // Build and push form into PaymentsFacade TransferForm
    const to = this.selectedToAccount();
    const from = this.selectedFromAccount();
    const amountNum = this.parseAmount(this.form.value.amount as any);
    const dateIso = this.toYmd(this.form.value.date as any);

    // Determine which account is external and needs metadata
    const isManualTo = to?.location === 'manual';
    const toLocation = String(to?.location || '').toUpperCase();
    const fromLocation = String(from?.location || '').toUpperCase();
    const isToExternal = toLocation === 'EXTERNAL' || isManualTo;
    const isFromExternal = fromLocation === 'EXTERNAL';

    // For ACH transfers, include the external account's metadata
    // - If TO is external/manual: include TO account details
    // - If FROM is external: include FROM account details (inbound ACH)
    let accountType: any = undefined;
    let accountCategory: any = undefined;
    let firstName: any = undefined;
    let lastName: any = undefined;
    let businessName: any = undefined;
    let routingNumber: any = undefined;
    let accountNumber: any = undefined;

    if (isToExternal) {
      // Outbound to external/manual
      accountType = to?.externalAccountType || to?.accountType || this.form.value.accountType || undefined;
      accountCategory = to?.externalAccountCategory || to?.accountCategory || this.form.value.accountCategory || undefined;
      
      // Only include personal details and routing/account for manual entries
      if (isManualTo) {
        firstName = to?.firstName || this.form.value.firstName || undefined;
        lastName = to?.lastName || this.form.value.lastName || undefined;
        businessName = to?.businessName || this.form.value.businessName || undefined;
        routingNumber = to?.routingNumber || this.form.value.routingNumber || undefined;
        accountNumber = to?.accountNumber || this.form.value.accountNumber || undefined;
      }
      // For saved external TO accounts, don't include routing/account (already linked)
    } else if (isFromExternal) {
      // Inbound from external (saved external account)
      accountType = from?.externalAccountType || from?.accountType || undefined;
      accountCategory = from?.externalAccountCategory || from?.accountCategory || undefined;
      // Don't include routing/account/name for saved external FROM - backend has this data
    }

    const request: PaymentRequest = {
      fromAccount: from?.id || from?.number || '',
      toAccount: isManualTo ? undefined : (to ? (to.id || to.number) : undefined),
      executionDate: dateIso,
      paymentType: this.determinePaymentType() as any,
      amount: amountNum.toFixed(2),
      currencyCode: 'USD' as any,
      memo: this.form.value.memo || undefined,
      firstName,
      lastName,
      businessName,
      routingNumber,
      accountNumber,
      accountType: accountType as any,
      accountCategory: accountCategory as any,
    };
    this.paymentDetailsForSigning.set(request);

    this.loading.set(true);
    this.error.set(null);
    try {
      const signature = await firstValueFrom(this.payments.signPayment(request));
      this.signedPayment.set({ digitalSignature: signature.digitalSignature, idempotencyKey: signature.idempotencyKey });
      const consent = signature?.consentDetails;
      // Respect backend decision only
      this.consentRequired.set(!!consent?.consentRequired);
      const normalizedDisclosures = Array.isArray(consent?.disclosureContent)
        ? (consent!.disclosureContent!.filter((v: any): v is string => typeof v === 'string'))
        : [];
      this.disclosureItems.set(normalizedDisclosures);

      // Enforce checkbox validators if disclosures exist
          const items = this.disclosureItems();
          // If server provides dynamic disclosure items, rely on them instead of base checkboxes
          if (items && items.length > 0) {
            this.form.get('terms')!.clearValidators();
            this.form.get('agreement')!.clearValidators();
          } else if (this.consentRequired()) {
            this.form.get('terms')!.setValidators(Validators.requiredTrue);
            this.form.get('agreement')!.setValidators(Validators.requiredTrue);
          } else {
            this.form.get('terms')!.clearValidators();
            this.form.get('agreement')!.clearValidators();
          }
          this.form.get('terms')!.updateValueAndValidity();
          this.form.get('agreement')!.updateValueAndValidity();

          // Dynamic disclosures: one checkbox per item when provided
          this.ensureDisclosureControls(items.length);

      this.mode.set('confirm');
        this.lockCoreFields(true); // prevent changes that would invalidate signature
    } catch (err: any) {
      this.error.set(err?.message || 'Failed to prepare payment');
    } finally {
      this.loading.set(false);
    }
  }

  canSubmit = computed(() => {
    if (!this.signedPayment()) return false;
    if (this.consentRequired()) {
      const hasDynamic = (this.disclosureItems() ?? []).length > 0;
      const disclosures = this.disclosuresSig() as any[];

      if (hasDynamic) {
        // Only require all dynamic disclosures to be checked
        if (disclosures && disclosures.length > 0) {
          const allChecked = disclosures.every(v => !!v);
          if (!allChecked) return false;
        } else {
          // If backend marked consent required but gave zero items, don't block
        }
      } else {
        // Fall back to base terms + agreement
        const terms = !!this.termsSig();
        const agreement = !!this.agreementSig();
        if (!terms || !agreement) return false;
      }
    }
    return true;
  });

  async submit(): Promise<void> {
    if (!this.canSubmit()) return;
    this.loading.set(true);
    this.error.set(null);
    try {
      // Step 1: Record consent if required
      if (this.consentRequired()) {
        const to = this.selectedToAccount();
        const isManual = (to?.location || '').toString().toLowerCase() === 'manual';
        const externalAccountId = isManual ? '' : (to?.id || '');
        const accountNumber = to?.accountNumber || (this.form.value.accountNumber as any) || '';
        const routingNumber = to?.routingNumber || (this.form.value.routingNumber as any) || '';
        await firstValueFrom(this.payments.setAchConsent({
          externalAccountId,
          accountNumber,
          routingNumber
        }));
      }

      // Step 2: Generate action token for ACH transfers (if TRANSMIT)
      const paymentType = this.determinePaymentType();
      if (paymentType === 'ACH_TRANSFER') {
        try {
          // MoveMoneyFacade has generateTransmitActionToken method
          const facade = this.payments as any;
          if (facade.generateTransmitActionToken) {
            const actionToken = await facade.generateTransmitActionToken('transaction');
            // Store in sessionStorage so MFA dialog can access it if needed
            sessionStorage.setItem('action_token', actionToken);
            // Token is also stored in facade's state and will be included in executePayment
          }
        } catch (tokenErr) {
          // If token generation fails, continue anyway
          // Backend will return MFA_REQUIRED if needed, interceptor will handle it
          console.warn('Action token generation failed, will retry if MFA required:', tokenErr);
        }
      }

      // Step 3: Execute payment (interceptor will auto-handle MFA_REQUIRED + retry)
      const result = await firstValueFrom(this.payments.executePayment().pipe(take(1)));
      console.log('[Payment Flow] ExecutePayment succeeded:', result);
      console.log('[Payment Flow] Setting mode to success');
      this.zone.run(() => this.mode.set('success'));
    } catch (err: any) {
      this.error.set(err?.message || 'Payment failed');
      this.toast.error(err?.message || 'Payment failed');
    } finally {
      this.loading.set(false);
    }
  }

  private ensureDisclosureControls(extraCount: number) {
    const arr = this.form.get('disclosures') as FormArray;
    while (arr.length < extraCount) arr.push(this.fb.control(false, Validators.requiredTrue));
    while (arr.length > extraCount) arr.removeAt(arr.length - 1);
  }

  private lockCoreFields(lock: boolean) {
    const keys = ['toAccountId','fromAccountId','amount','date','memo'];
    for (const k of keys) {
      const c = this.form.get(k);
      if (!c) continue;
      lock ? c.disable({ emitEvent: false }) : c.enable({ emitEvent: false });
    }
  }

  /** Reset signature/consent and unlock fields when user edits any summary row */
  resetAfterEdit(targetStep: number) {
    // Clear signing state and consent
    this.signedPayment.set(null);
    this.consentRequired.set(false);
    this.disclosureItems.set([]);

    // Clear validators and values for consent controls
    const terms = this.form.get('terms');
    const agreement = this.form.get('agreement');
    terms?.clearValidators();
    agreement?.clearValidators();
    terms?.setValue(false, { emitEvent: false });
    agreement?.setValue(false, { emitEvent: false });
    terms?.updateValueAndValidity({ emitEvent: false });
    agreement?.updateValueAndValidity({ emitEvent: false });

    // Clear dynamic disclosure checkboxes
    (this.form.get('disclosures') as FormArray).clear();

    // Reset manual/gate mode (exit any sub-flows)
    this.manualMode.set('none');
    this.manualStep.set(1);
    this.pendingTypeTarget.set(null);

    // If editing TO account (step 0), clear FROM selection to allow all TO accounts to show
    if (targetStep === 0) {
      this.selectedFromAccount.set(null);
      this.form.patchValue({ fromAccountId: '' }, { emitEvent: false });
    }

    // If editing FROM account (step 1), clear downstream selections
    if (targetStep === 1) {
      this.form.patchValue({ amount: null, date: null }, { emitEvent: false });
    }

    // If editing Amount (step 2), clear date
    if (targetStep === 2) {
      this.form.patchValue({ date: null }, { emitEvent: false });
    }

    // Unlock fields for editing
    this.lockCoreFields(false);

    // Return to wizard at requested step
    this.mode.set('wizard');
    this.jump(targetStep);
  }

  private parseAmount(input: unknown): number {
    if (typeof input === 'number') return isFinite(input) ? input : 0;
    if (typeof input === 'string') {
      // Strip currency symbols and grouping, keep sign and decimal
      const cleaned = input.replace(/,/g, '').replace(/[^0-9.-]/g, '');
      const n = parseFloat(cleaned);
      return isFinite(n) ? n : 0;
    }
    return 0;
  }

  private amountValue(): number {
    const raw = this.amountSig();
    return this.parseAmount(raw as any);
  }

  // reactive copies of form controls
  private amountSig!: () => unknown;
  private dateIsoSig!: () => unknown;
  private toIdSig!: () => unknown;
  private fromIdSig!: () => unknown;
  private termsSig!: () => unknown;
  private agreementSig!: () => unknown;
  private disclosuresSig!: () => unknown;

  // --- Manual entry validators & flow control ---

  /** ABA checksum for routing (9-digit weighted sum mod 10) */
  validateRoutingNumber(routing: string): boolean {
    if (!/^\d{9}$/.test(routing)) return false;
    const w = [3, 7, 1, 3, 7, 1, 3, 7, 1];
    let sum = 0;
    for (let i = 0; i < 9; i++) sum += Number(routing[i]) * w[i];
    return sum % 10 === 0;
  }

  /** 9–12 digits for account number */
  validateAccountNumber(acct: string): boolean {
    return /^\d{9,12}$/.test(acct);
  }

  /** User chose "Send to Person or Organization" under TO */
  startManualTo() {
    this.manualMode.set('to-manual');
    this.manualStep.set(1);
    this.selectedToAccount.set(null);
    this.form.patchValue({ toAccountId: '' }, { emitEvent: false });
  }

  /** Existing external lacking metadata: gate on type/category */
  startTypeCategoryGate(target: 'to' | 'from') {
    this.pendingTypeTarget.set(target);
    this.manualMode.set(target === 'to' ? 'to-type' : 'from-type');
    this.manualStep.set(1);
  }

  /** Called when user picks Personal/Business + Checking/Savings/Loan */
  setTypeCategory(category: string, type: string) {
    this.form.patchValue({ accountCategory: category, accountType: type }, { emitEvent: false });
    // manual: go to name step; gate: single step only
    if (this.manualMode() === 'to-manual') {
      this.manualStep.set(2);
    }
  }

  /** Continue from name step (validates one of the name shapes) */
  continueNames(): boolean {
    const cat = (this.form.value.accountCategory || '').toString().toUpperCase();
    if (cat === 'BUSINESS') {
      if (!this.form.value.businessName?.trim()) {
        this.error.set('Business name is required');
        return false;
      }
    } else {
      if (!this.form.value.firstName?.trim() || !this.form.value.lastName?.trim()) {
        this.error.set('First and last name are required');
        return false;
      }
    }
    this.error.set(null);
    this.manualStep.set(3);
    return true;
  }

  /** Continue from routing step (validates checksum) */
  continueRouting(): boolean {
    const r = (this.form.value.routingNumber || '').replace(/\D/g, '');
    if (!this.validateRoutingNumber(r)) {
      this.error.set('Invalid routing number (failed ABA checksum)');
      return false;
    }
    this.error.set(null);
    this.form.patchValue({ routingNumber: r }, { emitEvent: false });
    this.manualStep.set(4);
    return true;
  }

  /** Finish manual entry: create a "manual external account" and advance */
  completeManualTo(): boolean {
    const acct = (this.form.value.accountNumber || '').replace(/\D/g, '');
    if (!this.validateAccountNumber(acct)) {
      this.error.set('Account number must be 9-12 digits');
      return false;
    }

    const cat = (this.form.value.accountCategory || '').toString().toUpperCase();
    const isBiz = cat === 'BUSINESS';

    // Store a lightweight manual "account" for previews & signing
    const manual = {
      id: 'manual-to',
      location: 'manual', // Flag as manual entry (different from pre-existing EXTERNAL accounts)
      externalAccountType: (this.form.value.accountType || '').toString().toUpperCase(),
      externalAccountCategory: cat,
      firstName: isBiz ? undefined : (this.form.value.firstName || ''),
      lastName: isBiz ? undefined : (this.form.value.lastName || ''),
      businessName: isBiz ? (this.form.value.businessName || '') : undefined,
      routingNumber: this.form.value.routingNumber,
      accountNumber: acct,
      title: isBiz
        ? this.form.value.businessName
        : [this.form.value.firstName, this.form.value.lastName].filter(Boolean).join(' ')
    };

    this.selectedToAccount.set(manual);
    this.error.set(null);
    this.manualMode.set('none');
    this.manualStep.set(1);
    return true;
  }

  /** Apply metadata chosen in gate and proceed */
  applyTypeCategoryGateAndContinue() {
    const target = this.pendingTypeTarget();
    if (!target) {
      this.manualMode.set('none');
      return;
    }

    // Update the selected account with the chosen type/category
    const acc = target === 'to' ? this.selectedToAccount() : this.selectedFromAccount();
    if (acc) {
      acc.externalAccountType = this.form.value.accountType;
      acc.externalAccountCategory = this.form.value.accountCategory;
      // Mark that we need to update this account's metadata after execute
      const flag = this.needsTypeUpdate();
      this.needsTypeUpdate.set({ ...flag, [target]: true });
    }

    this.manualMode.set('none');
    this.pendingTypeTarget.set(null);
  }

  /** Hook when entering Date step to enforce ACH constraints */
  async onEnterDateStepGuard() {
    if (this.determinePaymentType() === 'ACH_TRANSFER') {
      await this.loadBlackoutDates();
      // Constraints already enforced via isDateValid + UI hint
    }
  }
}


