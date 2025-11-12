import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, Optional, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { DialogRef } from '@angular/cdk/dialog';
import { MoveMoneyFlowService } from './move-money-flow.service';
import { TxbAccountCardComponent, TxbAccountCardFullComponent, TxbAccountCardPersonComponent, TxbCardLabelExpandedComponent, TxbConfirmationMessageComponent, TxbSearchFilterRowComponent, TxbDateMemoFrameComponent, TxbReviewConsentsFrameComponent, TxbButtonComponent, TxbFdicLogoComponent, TxbAccountDestinationPickerComponent, TxbLegalNameFormComponent, TxbRoutingNumberFormComponent, TxbAccountNumberFormComponent, TxbCurrencyInputComponent, UpdatedCurrencyList, TxbCurrencyOption } from '@trexis/ui-sdk';
import { MoveMoneyFacade } from '@trexis/business-payments-sdk';
import { WorkspaceFacade } from '@trexis/business-workspace-sdk';
type AnyAccount = any;
import { Subscription } from 'rxjs';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'txb-move-money-flow',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SkeletonModule, TxbSearchFilterRowComponent, TxbAccountCardPersonComponent, TxbButtonComponent, TxbFdicLogoComponent,
    TxbCardLabelExpandedComponent, TxbAccountCardFullComponent, TxbAccountCardComponent, TxbConfirmationMessageComponent, TxbDateMemoFrameComponent, TxbReviewConsentsFrameComponent,
    TxbAccountDestinationPickerComponent, TxbLegalNameFormComponent, TxbRoutingNumberFormComponent, TxbAccountNumberFormComponent, TxbCurrencyInputComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col h-full">
      <!-- Content -->
      <div class="flex-1 overflow-y-auto">
        <!-- Wizard -->
        <ng-container *ngIf="flow.mode() === 'wizard'; else nonWizard">
          <ng-container [ngSwitch]="flow.current()">
            <div *ngSwitchCase="0">

              <!-- Normal TO lists (only when not in manual flow) -->
              <ng-container *ngIf="flow.manualMode() === 'none'; else toManualFlow">
                <txb-search-filter-row
                  [showFilterButton]="false"
                  [showExportButton]="false"
                  [placeholder]="'Search Accounts & People'"
                  [control]="searchToCtrl"
                ></txb-search-filter-row>
                <div class="p-4">
                  <txb-card-label-expanded 
                    title="My Accounts"
                    [showAddNew]="false"
                    [containerClass]="'w-full'"
                    [(expanded)]="expToMyAccounts"
                  ></txb-card-label-expanded>
                  <ng-container *ngIf="expToMyAccounts">
                    <ng-container *ngIf="loading(); else toMyAccountsList">
                      <!-- Account card skeletons -->
                      <div class="space-y-4">
                        <div class="relative rounded border border-surface-200 bg-surface-0 p-5" *ngFor="let i of [0,1,2,3]">
                          <!-- three-dots placeholder -->
                          <div class="absolute top-3 right-4">
                            <p-skeleton width="1.5rem" height="1rem" />
                          </div>

                          <div class="flex items-start justify-between gap-4">
                            <div class="flex items-center gap-3">
                              <p-skeleton width="1.5rem" height="1.5rem" styleClass="rounded-full" />
                              <div>
                                <p-skeleton width="16rem" styleClass="mb-2" />
                                <p-skeleton width="7rem" height=".75rem" />
                              </div>
                            </div>
                            <div class="text-right">
                              <p-skeleton width="8rem" height="1.25rem" styleClass="mb-2" />
                              <p-skeleton width="7rem" height=".75rem" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </ng-container>
                    <ng-template #toMyAccountsList>
                      <div class="flex flex-col gap-2.5">
                        <txb-account-card-full *ngFor="let acc of internalAccounts(); trackBy: trackById"
                          [cardName]="acc.name || acc.accountName || acc.title || acc.id"
                          [subtitle]="acc.number || acc.maskedNumber || (acc.accountNumber ? ('…' + (acc.accountNumber + '').slice(-4)) : '')"
                          [currentBalance]="formatCurrency(acc.balances?.availableBalance ?? acc.balances?.available ?? 0)"
                          [currentBalanceLabel]="'Available'"
                          [accountType]="acc.product?.type || acc.accountType || acc.productType || 'CHECKING'"
                          (selected)="onSelectTo(acc.id)">
                        </txb-account-card-full>
                      </div>
                    </ng-template>
                  </ng-container>

                  <txb-card-label-expanded
                    title="My External Accounts"
                    [showAddNew]="false"
                    [containerClass]="'w-full'"
                    [(expanded)]="expToExternal"
                  ></txb-card-label-expanded>
                  <ng-container *ngIf="expToExternal">
                    <div class="flex flex-col gap-2.5">
                      <txb-account-card *ngFor="let acc of externalAccounts(); trackBy: trackById"
                        [scopeLabel]="'External'"
                        [accountLabel]="externalAccountLabel(acc)"
                        (selected)="onSelectTo(acc.id)">
                      </txb-account-card>
                    </div>
                  </ng-container>

                  <txb-card-label-expanded
                    title="Vendors"
                    [showAddNew]="false"
                    [containerClass]="'w-full'"
                    [(expanded)]="expToVendors"
                  ></txb-card-label-expanded>
                  <txb-account-card-person *ngIf="expToVendors"
                    [name]="'Send to Person or Organization'"
                    [accountNumber]="'Get started by providing their account information'"
                    [bankName]="''"
                    [bankLogo]="''"
                    [personIcon]="'/assets/trexis/icons/arrow-vector.svg'"
                    (selected)="onSelectTo('person')">
                  </txb-account-card-person>
                </div>
              </ng-container>

              <!-- Manual TO sub-flow -->
              <ng-template #toManualFlow>
                <ng-container *ngIf="flow.manualMode() === 'to-manual'">
                  <div class="p-4 space-y-4">
                    <!-- 0.1 Type & Category -->
                    <ng-container *ngIf="flow.manualStep() === 1">
                      <txb-account-destination-picker
                        [(selectedAccount)]="manualAccountKind"
                        [(selectedAccountType)]="manualAccountType"
                      ></txb-account-destination-picker>
                      <div class="mt-4 flex flex-col items-center gap-3">
                        <txb-button 
                          [useTailwindSkin]="true" 
                          [label]="'Continue'" 
                          [disabled]="!manualAccountKind || !manualAccountType"
                          (clicked)="onContinueTypeCategory()"></txb-button>
                        <!-- <txb-link-button [label]="'Cancel'" (clicked)="flow.manualMode.set('none')"></txb-link-button> -->
                      </div>
                    </ng-container>

                    <!-- 0.2 Legal Name -->
                    <ng-container *ngIf="flow.manualStep() === 2">
                      <txb-legal-name-form
                        [accountCategory]="flow.form.value.accountCategory"
                        [firstName]="flow.form.value.firstName || ''"
                        [lastName]="flow.form.value.lastName || ''"
                        [businessName]="flow.form.value.businessName || ''"
                        (firstNameChange)="flow.form.patchValue({ firstName: $event })"
                        (lastNameChange)="flow.form.patchValue({ lastName: $event })"
                        (businessNameChange)="flow.form.patchValue({ businessName: $event })"
                      ></txb-legal-name-form>
                      <div class="mt-4 flex flex-col items-center gap-3">
                        <txb-button 
                          [useTailwindSkin]="true" 
                          [label]="'Continue'" 
                          [disabled]="!isNameStepValid()"
                          (clicked)="flow.continueNames()"></txb-button>
                        <!-- <txb-link-button [label]="'Back to Type'" (clicked)="flow.manualStep.set(1)"></txb-link-button> -->
                      </div>
                    </ng-container>

                    <!-- 0.3 Routing -->
                    <ng-container *ngIf="flow.manualStep() === 3">
                      <txb-routing-number-form
                        [value]="flow.form.value.routingNumber || ''"
                        (valueChange)="flow.form.patchValue({ routingNumber: $event })"
                        [backLabel]="'Back to Name'"
                        (back)="flow.manualStep.set(2)"
                      ></txb-routing-number-form>
                      <div class="mt-4 flex flex-col items-center gap-3">
                        <txb-button 
                          [useTailwindSkin]="true" 
                          [label]="'Continue'" 
                          [disabled]="!isRoutingStepValid()"
                          (clicked)="flow.continueRouting()"></txb-button>
                      </div>
                    </ng-container>

                    <!-- 0.4 Account Number -->
                    <ng-container *ngIf="flow.manualStep() === 4">
                      <txb-account-number-form
                        [value]="flow.form.value.accountNumber || ''"
                        (valueChange)="flow.form.patchValue({ accountNumber: $event })"
                        [backLabel]="'Back to Routing Number'"
                        (back)="flow.manualStep.set(3)"
                      ></txb-account-number-form>
                      <div class="mt-4 flex flex-col items-center gap-3">
                        <txb-button 
                          [useTailwindSkin]="true" 
                          [label]="'Continue'" 
                          [disabled]="!isAccountNumberStepValid()"
                          (clicked)="onCompleteManualTo()"></txb-button>
                        <!-- <txb-link-button [label]="'Cancel'" (clicked)="flow.manualMode.set('none')"></txb-link-button> -->
                      </div>
                    </ng-container>
                  </div>
                </ng-container>

                <!-- Type/Category gate for existing external accounts -->
                <ng-container *ngIf="flow.manualMode() === 'to-type' || flow.manualMode() === 'from-type'">
                  <div class="p-4">
                    <txb-account-destination-picker
                      [(selectedAccount)]="gateAccountKind"
                      [(selectedAccountType)]="gateAccountType"
                    ></txb-account-destination-picker>
                    <div class="mt-4 flex flex-col items-center gap-3">
                      <txb-button 
                        [useTailwindSkin]="true" 
                        [label]="'Continue'" 
                        [disabled]="!gateAccountKind || !gateAccountType"
                        (clicked)="onApplyTypeCategoryGate()"></txb-button>
                      <!-- <txb-link-button [label]="'Cancel'" (clicked)="flow.manualMode.set('none')"></txb-link-button> -->
                    </div>
                  </div>
                </ng-container>
              </ng-template>
            </div>
            <div *ngSwitchCase="1" class="space-y-4">
            <!-- FROM type/category gate (external account missing metadata) -->
            <ng-container *ngIf="flow.manualMode() === 'from-type'; else fromNormalList">
              <div class="p-4">
                <txb-account-destination-picker
                  [(selectedAccount)]="gateAccountKind"
                  [(selectedAccountType)]="gateAccountType"
                ></txb-account-destination-picker>
                <div class="mt-4 flex flex-col items-center gap-3">
                  <txb-button 
                    [useTailwindSkin]="true" 
                    [label]="'Continue'" 
                    [disabled]="!gateAccountKind || !gateAccountType"
                    (clicked)="onApplyTypeCategoryGate()"></txb-button>
                  <!-- <txb-link-button [label]="'Cancel'" (clicked)="flow.manualMode.set('none')"></txb-link-button> -->
                </div>
              </div>
            </ng-container>

            <ng-template #fromNormalList>
            <txb-search-filter-row
              [showFilterButton]="false"
              [showExportButton]="false"
              [placeholder]="'Search Accounts & People'"
              [control]="searchFromCtrl"
            ></txb-search-filter-row>
              <div class="p-4">
              <txb-fdic-logo
              *ngIf="shouldShowFdicLogo()"
              [text]="'FDIC-Insured — Backed by the full faith and credit of the U.S. Government'"
              [width]="'48px'"
              [height]="'auto'"
            ></txb-fdic-logo>
                <txb-card-label-expanded
                  title="My Accounts"
                  [showAddNew]="false"
                  [containerClass]="'w-full'"
                  [(expanded)]="expFromMyAccounts"
                ></txb-card-label-expanded>
              <ng-container *ngIf="expFromMyAccounts">
              <ng-container *ngIf="loadingFrom(); else fromMyAccountsList">
              <div class="space-y-4">
                        <div class="relative rounded border border-surface-200 bg-surface-0 p-5" *ngFor="let i of [0,1,2,3]">
                          <!-- three-dots placeholder -->
                          <div class="absolute top-3 right-4">
                            <p-skeleton width="1.5rem" height="1rem" />
                          </div>

                          <div class="flex items-start justify-between gap-4">
                            <div class="flex items-center gap-3">
                              <p-skeleton width="1.5rem" height="1.5rem" styleClass="rounded-full" />
                              <div>
                                <p-skeleton width="16rem" styleClass="mb-2" />
                                <p-skeleton width="7rem" height=".75rem" />
                              </div>
                            </div>
                            <div class="text-right">
                              <p-skeleton width="8rem" height="1.25rem" styleClass="mb-2" />
                              <p-skeleton width="7rem" height=".75rem" />
                            </div>
                          </div>
                        </div>
                      </div>
              </ng-container>
              <ng-template #fromMyAccountsList>
                <div class="flex flex-col gap-2.5">
                  <txb-account-card-full *ngFor="let acc of internalAccounts(); trackBy: trackById"
                      [cardName]="acc.name || acc.accountName || acc.title || acc.id"
                    [subtitle]="acc.number || acc.maskedNumber || (acc.accountNumber ? ('…' + (acc.accountNumber + '').slice(-4)) : '')"
                    [currentBalance]="formatCurrency(acc.balances?.availableBalance ?? acc.balances?.available ?? 0)"
                      [currentBalanceLabel]="'Available'"
                      [accountType]="acc.product?.type || acc.accountType || acc.productType || 'CHECKING'"
                      (selected)="onSelectFrom(acc.id)">
                    </txb-account-card-full>
                </div>
              </ng-template>
                </ng-container>

                <txb-card-label-expanded
                  title="My External Accounts"
                  [showAddNew]="false"
                  [containerClass]="'w-full'"
                  [(expanded)]="expFromExternal"
                ></txb-card-label-expanded>
                <ng-container *ngIf="expFromExternal">
                <div class="flex flex-col gap-2.5">
                  <txb-account-card *ngFor="let acc of externalAccounts(); trackBy: trackById"
                      [scopeLabel]="'External'"
                      [accountLabel]="externalAccountLabel(acc)"
                      (selected)="onSelectFrom(acc.id)">
                    </txb-account-card>
                </div>
                 
                </ng-container>
              </div>
            </ng-template>
            </div>
            <div *ngSwitchCase="2" class="flex flex-col px-5 py-3.5 p-3">
              <div class="max-w-[358px] mx-auto w-full">
                <txb-currency-input
                  [customFormGroup]="flow.form"
                  [customFormControl]="amountCtrl"
                  [selectedCurrency]="selectedCurrency"
                  [currenciesAvailable]="currencyOptions"
                  [labelText]="'Amount'"
                  [isFormSubmitted]="false"
                  (onCurrencyChange)="onCurrencyChange($event)"
                ></txb-currency-input>
                
                <p class="mt-4 text-xs text-text-secondary">
                  Transfers made after 5:00 pm will not be processed until the following business day.
                </p>
              </div>
            </div>
            <div *ngSwitchCase="3" class="flex flex-col px-5 flex items-center justify-center">
              <txb-date-memo-frame
                [dateControl]="dateCtrl"
                [memoControl]="memoCtrl"
                [firstDayOfWeek]="0"
                [minDate]="flow.todayDate()"
                [disabledDates]="flow.disabledDates()"
                [disabledDays]="flow.disabledDays()"
                [maxCharacters]="80"
              ></txb-date-memo-frame>
              <div *ngIf="isSelectedDateInvalid()" class="mt-2 text-xs text-red-600">
                Selected date is not available. We will schedule for the next business day.
              </div>
            </div>
          </ng-container>
        </ng-container>

        <!-- Confirm & Success -->
        <ng-template #nonWizard>
          <ng-container [ngSwitch]="flow.mode()">
            <!-- Confirm summary + consents -->
            <div *ngSwitchCase="'confirm'" class="space-y-3 py-2">
            <txb-fdic-logo
              *ngIf="shouldShowFdicLogo()"
              [text]="'FDIC-Insured — Backed by the full faith and credit of the U.S. Government'"
              [width]="'48px'"
              [height]="'auto'"
            ></txb-fdic-logo>

              <txb-review-consents-frame
                [toControl]="toCtrl"
                [fromControl]="fromCtrl"
                [amountControl]="amountCtrl"
                [dateControl]="dateCtrl"
                [memoControl]="memoCtrl"
                [termsControl]="termsCtrl"
                [agreementControl]="agreementCtrl"
                [toLabel]="flow.toPreview()"
                [fromLabel]="flow.fromPreview()"
                [amountLabel]="flow.amountPreview()"
                [dateLabel]="flow.datePreview()"
                [accountTypeLabel]="accountTypePreview()"
                [nameLabel]="namePreview()"
                [routingNumberLabel]="routingNumberPreview()"
                [accountNumberLabel]="accountNumberPreview()"
                [termsLabel]="termsLabel()"
                [agreementLabel]="agreementLabel()"
                [consentRequired]="flow.consentRequired()"
                [disclosureItems]="flow.disclosureItems()"
                [consentControls]="consentFormControls()"
                (editRequest)="onEditRequest($event)"
                [disclaimerText]="'Funds are typically available in 1–2 business days.'"
              ></txb-review-consents-frame>
            </div>

            <!-- Success confirmation message -->
            <div *ngSwitchCase="'success'" class="w-full flex items-center justify-center h-screen h-full bg-brand-600 text-text-inverse p-6">
              <txb-confirmation-message
                [amount]="flow.getPayload().amount"
                currencyCode="USD"
                [toAccount]="flow.toPreview()"
                [fromAccount]="flow.fromPreview()"
                [successIconUrl]="'/assets/trexis/icons/success-check.svg'"
                [date]="flow.getPayload().date"
                (ok)="onSuccessOk()">
              </txb-confirmation-message>
            </div>
          </ng-container>
        </ng-template>
      </div>

      <!-- Footer -->
      <div class="flex flex-col items-center" *ngIf="showFooter()">
        <div class="py-3.5 grid grid-cols-1 justify-items-center content-center">
          <div class="w-96 text-center justify-start text-text-secondary py-2 text-xs" *ngIf="flow.mode() === 'wizard' && flow.current() === 3">
            {{ flow.amountPreview() }} will be sent {{ flow.datePreview() }}.
          </div>
          <txb-button
            (clicked)="onPrimary()"
            [useTailwindSkin]="true"
            [size]="'large'"
            [label]="primaryLabel()"
            [disabled]="isButtonDisabled()"
            [loading]="isButtonLoading()"
          ></txb-button>
          <!-- <div *ngIf="flow.error()" class="mt-2 text-xs text-red-600">{{ flow.error() }}</div> -->
        </div>
      </div>
      <!-- <div class="w-96 px-5 py-3.5 left-[333px] top-[861px] absolute bg-zinc-300 rounded inline-flex justify-center items-center gap-2.5">
        <div class="justify-center text-neutral-500 text-base">
          <button type="button" class="text-sm text-text-secondary hover:underline" (click)="onBack()" [disabled]="flow.mode() === 'wizard' && flow.current()===0">Back</button>
          <button type="button" class="px-4 py-2 bg-brand-600 text-white rounded" (click)="onPrimary()">{{ primaryLabel() }}</button>
        </div>
      </div> -->
    </div>
  `,
})
export class MoveMoneyFlowComponent implements OnInit {
  private payments = inject(MoveMoneyFacade);
  private workspace = inject(WorkspaceFacade);

  constructor(public flow: MoveMoneyFlowService, @Optional() private ref?: DialogRef<any>) {
    // Watch step changes in an injection context
    effect(() => {
      if (this.flow.mode() !== 'wizard') return;
      const idx = this.flow.current();
      if (idx === 0) {
        this.refreshToAccounts();
      } else if (idx === 1) {
        this.refreshFromAccounts();
      }
    });
  }

  readonly loading = signal(false);
  readonly loadingFrom = signal(false);
  readonly allAccounts = computed(() => (this.payments as any).allAccounts?.() ?? []);
  // Prefer direction-filtered result from accounts facade when present; otherwise fallback to MoveMoneyFacade
  private readonly dirAccounts = computed<AnyAccount[]>(() => {
    const accountsFacade = (this.payments as any).accountsFacade as any;
    const arr = accountsFacade?.accounts?.();
    return Array.isArray(arr) && arr.length ? arr : (this.allAccounts() as AnyAccount[]);
  });
  searchToCtrl = new FormControl<string>('');
  searchFromCtrl = new FormControl<string>('');
  private searchToSig = toSignal(this.searchToCtrl.valueChanges, { initialValue: '' });
  private searchFromSig = toSignal(this.searchFromCtrl.valueChanges, { initialValue: '' });

  readonly internalAccounts = computed<AnyAccount[]>(() => {
    const q = (this.flow.mode() === 'wizard' && this.flow.current() === 0 ? this.searchToSig() : this.searchFromSig()) as string;
    const lc = (q || '').toString().toLowerCase().trim();
    return (this.dirAccounts() as AnyAccount[])
      .filter(a => String(a?.location ?? 'INTERNAL').toUpperCase() !== 'EXTERNAL')
      .filter(a => this.matchesAccount(a, lc));
  });
  readonly externalAccounts = computed<AnyAccount[]>(() => {
    const q = (this.flow.mode() === 'wizard' && this.flow.current() === 0 ? this.searchToSig() : this.searchFromSig()) as string;
    const lc = (q || '').toString().toLowerCase().trim();
    return (this.dirAccounts() as AnyAccount[])
      .filter(a => String(a?.location ?? 'INTERNAL').toUpperCase() === 'EXTERNAL')
      .filter(a => this.matchesAccount(a, lc));
  });

  async ngOnInit() {
    this.loading.set(true);
    try {
      const workspaceId = await new Promise<string | null>((resolve) => {
        let sub: Subscription | undefined;
        sub = this.workspace.selectedId().subscribe(id => { resolve(id); sub?.unsubscribe(); });
      });
      if (workspaceId) {
        await new Promise<void>((resolve) => {
          this.payments.initialize(workspaceId).subscribe({ next: () => resolve(), error: () => resolve() });
        });
        // Initial fetch for TO on first entry
        await this.refreshToAccounts();
        // Optionally preload blackout/cutoff for ACH
        await this.flow.loadBlackoutDates();
      }
    } finally {
      this.loading.set(false);
    }

    // Effect moved to constructor to ensure injection context
  }
 
  // Accordion expanded states (default: open)
  expToMyAccounts = true;
  expToExternal = true;
  expToVendors = true;
  expFromMyAccounts = true;
  expFromExternal = true;

  // Manual entry type/category selections
  manualAccountKind: string | null = null;
  manualAccountType: string | null = null;
  gateAccountKind: string | null = null;
  gateAccountType: string | null = null;

  // Currency input
  currencyOptions: TxbCurrencyOption[] = UpdatedCurrencyList;
  selectedCurrency: TxbCurrencyOption = UpdatedCurrencyList[0]; // Default to USD

  onCurrencyChange(currency: TxbCurrencyOption) {
    this.selectedCurrency = currency;
    // Update any currency-related logic here if needed
  }

  onBack() {
    if (this.flow.mode() === 'confirm') { this.flow.backFromConfirm(); return; }
    this.flow.prev();
  }

  primaryLabel(): string {
    if (this.flow.mode() === 'success') return 'Done';
    if (this.flow.mode() === 'confirm') {
      // More explicit when consent required
      return this.flow.consentRequired() ? 'Submit Transfer' : 'Confirm';
    }
    const step = this.flow.current();
    switch (step) {
      case 0: return 'Continue'; // TO account (not shown - card selection)
      case 1: return 'Continue'; // FROM account (not shown - card selection)
      case 2: return 'Continue'; // Amount
      case 3: return 'Set Date'; // Date
      default: return 'Continue';
    }
  }

  datePhrase(): string {
    const iso = String(this.flow.form.value.date || '');
    if (!iso) return '';
    const d = new Date(iso);
    const today = new Date();
    today.setHours(0,0,0,0);
    const isToday = d.toDateString() === today.toDateString();
    const formatted = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(d);
    return `${isToday ? 'Today, ' : ''}${formatted}`;
  }

  showFooter(): boolean {
    // Hide on success screen (no footer button needed)
    if (this.flow.mode() === 'success') return false;
    // Hide on wizard steps 0 and 1 (card selection, no button needed)
    if (this.flow.mode() === 'wizard' && (this.flow.current() === 0 || this.flow.current() === 1)) return false;
    // Show on wizard steps 2-3 and confirm
    return true;
  }

  isButtonDisabled(): boolean {
    const mode = this.flow.mode();
    const step = this.flow.current();

    // Success: never disabled
    if (mode === 'success') return false;

    // Confirm: disabled until all consents checked
    if (mode === 'confirm') return !this.flow.canSubmit();

    // Wizard steps
    if (mode === 'wizard') {
      switch (step) {
        case 2: // Amount
          // Disabled if amount invalid or no amount entered
          const amount = this.flow.form.value.amount;
          return !amount || amount <= 0;
        
        case 3: // Date
          // Disabled if no date selected or date invalid
          const date = this.flow.form.value.date;
          if (!date) return true;
          // Check if memo exceeds max length
          const memo = this.flow.form.value.memo || '';
          return memo.length > 80;
        
        default:
          return false;
      }
    }

    return false;
  }

  isButtonLoading(): boolean {
    // Loading is controlled by flow.loading() signal
    // This is set during:
    // - Signing payment (Step 3 -> Confirm)
    // - Executing payment (Confirm -> Success)
    return this.flow.loading();
  }

  shouldShowFdicLogo(): boolean {
    // Only show FDIC logo for internal transfers (both accounts are internal)
    const to = this.flow.selectedToAccount();
    const from = this.flow.selectedFromAccount();
    const toLocation = String(to?.location || 'INTERNAL').toUpperCase();
    const fromLocation = String(from?.location || 'INTERNAL').toUpperCase();
    return toLocation === 'INTERNAL' && fromLocation === 'INTERNAL';
  }

  async onPrimary() {
    if (this.flow.mode() === 'success') {
      // Close the modal/dialog
      this.closeWithPayload();
      return;
    }
    if (this.flow.mode() === 'confirm') {
      await this.flow.submit();
      return;
    }
    if (this.flow.current() < 2) {
      this.flow.next();
    } else if (this.flow.current() === 2) {
      // Step 2 -> 3 (Amount -> Date)
      if (!this.flow.validateAmount()) return;
      this.flow.next();
      // Load ACH restrictions when entering date step
      await this.flow.onEnterDateStep();
    } else if (this.flow.current() === 3) {
      // Step 3 -> Confirm (Date -> Confirm)
      // Guard: ensure ACH blackout/cutoff logic is applied before confirm
      await this.flow.onEnterDateStepGuard();
      await this.flow.goToConfirm();
    }
  }

  closeWithPayload() { this.ref?.close(this.flow.getPayload()); }

  onSelectTo(source: string) {
    if (source === 'person') {
      this.flow.startManualTo();
      return;
    }

    const account = (this.dirAccounts() as AnyAccount[]).find(a => (a?.id ?? a) === source) ?? source;
    this.flow.setSelectedTo(account);

    // Check if external account is missing type/category metadata
    const isExternal = String(account?.location ?? 'INTERNAL').toUpperCase() === 'EXTERNAL';
    const missingMeta = isExternal && (!account?.externalAccountType || !account?.externalAccountCategory);

    if (missingMeta) {
      this.flow.startTypeCategoryGate('to');
    } else {
      this.flow.current.set(1);
      this.flow.maxVisited.set(Math.max(this.flow.maxVisited(), 1));
      this.refreshFromAccounts();
    }
  }

  onSelectFrom(source: string) {
    const account = (this.dirAccounts() as AnyAccount[]).find(a => (a?.id ?? a) === source) ?? source;
    this.flow.setSelectedFrom(account);

    // Check if external account is missing type/category metadata
    const isExternal = String(account?.location ?? 'INTERNAL').toUpperCase() === 'EXTERNAL';
    const missingMeta = isExternal && (!account?.externalAccountType || !account?.externalAccountCategory);

    if (missingMeta) {
      this.flow.startTypeCategoryGate('from');
    } else {
      this.flow.current.set(2);
      this.flow.maxVisited.set(Math.max(this.flow.maxVisited(), 2));
      this.refreshToAccounts();
    }
  }

  get amountCtrl(): FormControl {
    return this.flow.form.get('amount') as FormControl;
  }
  get toCtrl(): FormControl {
    return this.flow.form.get('toAccountId') as FormControl;
  }
  get fromCtrl(): FormControl {
    return this.flow.form.get('fromAccountId') as FormControl;
  }
  get dateCtrl(): FormControl {
    return this.flow.form.get('date') as FormControl;
  }
  get memoCtrl(): FormControl {
    return this.flow.form.get('memo') as FormControl;
  }
  get termsCtrl(): FormControl {
    return this.flow.form.get('terms') as FormControl;
  }
  get agreementCtrl(): FormControl {
    return this.flow.form.get('agreement') as FormControl;
  }
  get accountTypeCtrl(): FormControl {
    return this.flow.form.get('accountType') as FormControl;
  }

  trackById = (_: number, a: any) => a?.id ?? a;

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v ?? 0);
  }

  externalAccountLabel(acc: AnyAccount): string {
    // Desired format: "External  <Type>  …last4"
    const scope = 'External';
    const type = String(acc?.externalAccountType || acc?.product?.typeName || acc?.product?.type || acc?.name || acc?.title || '').trim();
    const num = String(acc?.number || '').replace(/\s+/g, '');
    const last4 = num && num.length >= 4 ? num.slice(-4) : (num.replace(/\*/g, '').slice(-4) || '');
    const ending = last4 ? `…${last4}` : '';
    return [scope, type, ending].filter(Boolean).join(' ');
  }

  private matchesAccount(a: AnyAccount, lcQuery: string): boolean {
    if (!lcQuery) return true;
    const fields = [a?.accountName, a?.title, a?.name, a?.productType, a?.accountType, a?.id, a?.number, a?.maskedNumber, a?.accountNumber]
      .map((x: any) => (x ?? '').toString().toLowerCase());
    return fields.some((f: string) => f.includes(lcQuery));
  }

  toLabel(): string {
    const acc = this.flow.selectedToAccount();
    if (!acc) return this.toCtrl.value || '';
    const name = acc.accountName || acc.title || acc.name || '';
    const ending = acc.maskedNumber ? `…${acc.maskedNumber}` : (acc.number ? `…${String(acc.number).slice(-4)}` : '');
    return [name, ending].filter(Boolean).join(' ');
  }

  fromLabel(): string {
    const acc = this.flow.selectedFromAccount();
    if (!acc) return this.fromCtrl.value || '';
    const name = acc.accountName || acc.title || acc.name || '';
    const ending = acc.maskedNumber ? `…${acc.maskedNumber}` : (acc.number ? `…${String(acc.number).slice(-4)}` : '');
    return [name, ending].filter(Boolean).join(' ');
  }

  consentFormControls() {
    return (this.flow.form.get('disclosures') as any)?.controls ?? [];
  }

  termsLabel(): string {
    // Prefer server-provided disclosures; fallback per payment type
    const items = this.flow.disclosureItems();
    if (items && items.length > 0) return items[0] || 'I authorize this transfer.';
    return this.flow.determinePaymentType() === 'ACH_TRANSFER'
      ? 'I authorize this ACH transfer.'
      : 'I authorize this internal transfer.';
  }

  agreementLabel(): string {
    const items = this.flow.disclosureItems();
    if (items && items.length > 1) return items[1] || 'I accept the transfer terms and agreements.';
    return 'I accept the transfer terms and agreements.';
  }

  accountTypePreview(): string | null {
    const acc = this.flow.selectedToAccount();
    if (!acc) return null;
    // Only show for external/manual accounts
    const isExternal = String(acc?.location ?? 'INTERNAL').toUpperCase() === 'EXTERNAL' || acc?.location === 'manual';
    if (!isExternal) return null;

    const category = (acc?.externalAccountCategory || this.flow.form.value.accountCategory || '').toString().toUpperCase();
    const type = (acc?.externalAccountType || this.flow.form.value.accountType || '').toString().toUpperCase();
    if (!category && !type) return null;

    const prettyCategory = (c: string) => ({
      'PERSONAL': 'Personal',
      'BUSINESS': 'Business'
    } as Record<string,string>)[c] || (c ? c[0] + c.slice(1).toLowerCase() : '');

    const prettyType = (t: string) => ({
      'CHECKING': 'Checking',
      'SAVINGS': 'Savings',
      'LOAN': 'Loan'
    } as Record<string,string>)[t] || (t ? t[0] + t.slice(1).toLowerCase() : '');

    return [prettyCategory(category), prettyType(type)].filter(Boolean).join(' | ');
  }

  namePreview(): string | null {
    const acc = this.flow.selectedToAccount();
    if (!acc) return null;
    const isExternal = String(acc?.location ?? 'INTERNAL').toUpperCase() === 'EXTERNAL' || acc?.location === 'manual';
    if (!isExternal) return null;

    if (acc?.businessName) return acc.businessName;
    const first = acc?.firstName || this.flow.form.value.firstName || '';
    const last = acc?.lastName || this.flow.form.value.lastName || '';
    if (!first && !last) return null;
    return [first, last].filter(Boolean).join(' ');
  }

  routingNumberPreview(): string | null {
    const acc = this.flow.selectedToAccount();
    if (!acc) return null;
    const isExternal = String(acc?.location ?? 'INTERNAL').toUpperCase() === 'EXTERNAL' || acc?.location === 'manual';
    if (!isExternal) return null;

    return acc?.routingNumber || this.flow.form.value.routingNumber || null;
  }

  accountNumberPreview(): string | null {
    const acc = this.flow.selectedToAccount();
    if (!acc) return null;
    const isExternal = String(acc?.location ?? 'INTERNAL').toUpperCase() === 'EXTERNAL' || acc?.location === 'manual';
    if (!isExternal) return null;

    return acc?.accountNumber || this.flow.form.value.accountNumber || null;
  }

  isSelectedDateInvalid(): boolean {
    const val: any = this.flow.form.value.date as any;
    return !this.flow.isDateValid(val ?? null);
  }

  private async refreshToAccounts(): Promise<void> {
    const accountsFacade = (this.payments as any).accountsFacade as any;
    if (!accountsFacade?.loadTransferAccounts) return;
    const workspaceId = await new Promise<string | null>((resolve) => {
      let sub: Subscription | undefined;
      sub = this.workspace.selectedId().subscribe(id => { resolve(id); sub?.unsubscribe(); });
    });
    if (!workspaceId) return;
    const fromId = this.flow.form.value.fromAccountId || undefined;
    accountsFacade.loadTransferAccounts({ workspaceId, directionFilter: 'TO', accountId: fromId }).subscribe();
  }

  private async refreshFromAccounts(): Promise<void> {
    const accountsFacade = (this.payments as any).accountsFacade as any;
    if (!accountsFacade?.loadTransferAccounts) return;
    
    this.loadingFrom.set(true);
    try {
      const workspaceId = await new Promise<string | null>((resolve) => {
        let sub: Subscription | undefined;
        sub = this.workspace.selectedId().subscribe(id => { resolve(id); sub?.unsubscribe(); });
      });
      if (!workspaceId) return;
      const toId = this.flow.form.value.toAccountId || undefined;
      
      await new Promise<void>((resolve) => {
        accountsFacade.loadTransferAccounts({ workspaceId, directionFilter: 'FROM', accountId: toId }).subscribe({
          next: () => resolve(),
          error: () => resolve()
        });
      });
    } finally {
      this.loadingFrom.set(false);
    }
  }

  onEditRequest(field: 'to' | 'from' | 'amount' | 'date' | 'memo' | 'accountType' | 'name' | 'routingNumber' | 'accountNumber') {
    // Manual account detail fields all route back to TO step and enter manual mode
    if (field === 'accountType') {
      this.flow.resetAfterEdit(0);
      this.flow.startManualTo();
      this.flow.manualStep.set(1);
      return;
    }
    if (field === 'name') {
      this.flow.resetAfterEdit(0);
      this.flow.startManualTo();
      this.flow.manualStep.set(2);
      return;
    }
    if (field === 'routingNumber') {
      this.flow.resetAfterEdit(0);
      this.flow.startManualTo();
      this.flow.manualStep.set(3);
      return;
    }
    if (field === 'accountNumber') {
      this.flow.resetAfterEdit(0);
      this.flow.startManualTo();
      this.flow.manualStep.set(4);
      return;
    }

    const map: Record<string, number> = { to: 0, from: 1, amount: 2, date: 3, memo: 3 };
    const idx = map[field] ?? 0;
    this.flow.resetAfterEdit(idx);
  }

  onSuccessOk() {
    this.closeWithPayload();
  }

  // --- Manual entry validation helpers ---

  isNameStepValid(): boolean {
    const category = (this.flow.form.value.accountCategory || '').toString().toUpperCase();
    const isBusiness = category === 'BUSINESS';
    
    if (isBusiness) {
      const businessName = (this.flow.form.value.businessName || '').trim();
      return businessName.length > 0;
    } else {
      const firstName = (this.flow.form.value.firstName || '').trim();
      const lastName = (this.flow.form.value.lastName || '').trim();
      return firstName.length > 0 && lastName.length > 0;
    }
  }

  isRoutingStepValid(): boolean {
    const routing = (this.flow.form.value.routingNumber || '').replace(/\D/g, '');
    return this.flow.validateRoutingNumber(routing);
  }

  isAccountNumberStepValid(): boolean {
    const account = (this.flow.form.value.accountNumber || '').replace(/\D/g, '');
    return this.flow.validateAccountNumber(account);
  }

  // --- Manual entry handlers ---

  onCompleteManualTo() {
    if (this.flow.completeManualTo()) {
      this.flow.current.set(1);
      this.flow.maxVisited.set(Math.max(this.flow.maxVisited(), 1));
      this.refreshFromAccounts();
    }
  }

  onContinueTypeCategory() {
    // Extract category from manualAccountKind (id: 'personal' or 'business')
    // Extract type from manualAccountType (id: 'checking', 'savings', 'loan')
    const category = (this.manualAccountKind || 'personal').toUpperCase();
    const type = (this.manualAccountType || 'checking').toUpperCase();
    this.flow.setTypeCategory(category, type);
  }

  onApplyTypeCategoryGate() {
    // Extract category and type from gate selections
    const category = (this.gateAccountKind || 'personal').toUpperCase();
    const type = (this.gateAccountType || 'checking').toUpperCase();
    this.flow.setTypeCategory(category, type);
    
    // Capture target BEFORE calling applyTypeCategoryGateAndContinue (which clears it)
    const target = this.flow.pendingTypeTarget();
    this.flow.applyTypeCategoryGateAndContinue();
    
    if (target === 'to') {
      this.flow.current.set(1);
      this.flow.maxVisited.set(Math.max(this.flow.maxVisited(), 1));
      this.refreshFromAccounts();
    } else if (target === 'from') {
      this.flow.current.set(2);
      this.flow.maxVisited.set(Math.max(this.flow.maxVisited(), 2));
      this.refreshToAccounts();
    }
  }
}


