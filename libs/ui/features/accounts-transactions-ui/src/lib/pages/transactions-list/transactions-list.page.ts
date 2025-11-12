import { Component, ViewEncapsulation, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, NgIf, NgForOf, DOCUMENT } from '@angular/common';
import { TxbSearchFilterRowComponent,
  TxbTransactionCardComponent, TxbTransactionSectionLabelComponent, TxbTransactionsFiltersPanelComponent, TxbTransactionMonthLabelComponent, TxbTransactionCardCheckHoldComponent, TxbTransactionCardMobileDepositsComponent, TxbModalComponent, TxbTransactionDetailComponent, TxbCdkDialogComponent, TXB_DIALOG_OPEN } from '@trexis/ui-sdk';
import type { TxbFilterState } from '@trexis/ui-sdk';
import { AccountsTransactionsFacade, buildSearchFiltersFromUi } from '@trexis/business-accounts-transactions-sdk';
import { Transaction } from '@trexis/domain-accounts-transactions-models';
import { ActivatedRoute } from '@angular/router';

@Component({
  standalone: true,
  selector: 'trexis-transactions-list-page',
  imports: [CommonModule, TxbTransactionCardComponent, TxbTransactionSectionLabelComponent,
    TxbSearchFilterRowComponent,
    TxbTransactionsFiltersPanelComponent, TxbTransactionMonthLabelComponent, TxbTransactionCardCheckHoldComponent, NgIf, NgForOf, CurrencyPipe],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './transactions-list.page.html'
})
export class TransactionsListPage {
  private readonly facade = inject(AccountsTransactionsFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly doc = inject(DOCUMENT);

  isExpanded = false;
  private _query = '';
  get query(): string { return this._query; }
  set query(v: string) {
    this._query = v ?? '';
    // If the user cleared the search box, immediately revert to list (no search)
    if ((this._query || '').trim() === '') {
      // Ensure accountId is known before applying
      if (this.accountId) {
        this.applyFilters(this.filters);
      }
    }
  }
  filtersOpen = false;
  filters: TxbFilterState = {
    transactionType: 'All Transactions',
    category: 'All Categories',
    dates: 'Past 90 Days',
    amountFrom: '$0.00',
    amountTo: '$500.00',
    checkNumberFrom: '0000',
    checkNumberTo: '1234'
  };

  // data
  accountId: string | null = null;
  all: Transaction[] = [];
  pending: Transaction[] = [];
  completedGroups: { key: string; label: string; total: number; items: Transaction[] }[] = [];
  loading = () => this.facade.loading();

  // CDK dialog bridge
  private openDialog = inject(TXB_DIALOG_OPEN);

  constructor() {
    // Try current route first (if directly mounted with param)
    const selfId = this.route.snapshot.paramMap.get('acctId');
    // Fallback to parent route which actually defines ':acctId'
    const parentId = this.route.parent?.snapshot.paramMap.get('acctId') ?? null;
    const id = selfId ?? parentId;
    this.accountId = id;
    if (id) {
      this.load(id);
    }

    // React to future param changes (navigating between accounts without destroying component)
    this.route.parent?.paramMap.subscribe(pm => {
      const nextId = pm.get('acctId');
      if (nextId && nextId !== this.accountId) {
        this.accountId = nextId;
        this.load(nextId);
      }
    });
  }

  private load(accountId: string) {
    this.facade.listTransactions(accountId).subscribe(page => {
      this.all = page.items ?? [];
      this.partition();
    });
  }

  private partition() {
    const safeItems = Array.isArray(this.all) ? this.all : [];
    this.pending = safeItems.filter(t => !!t?.pending);
    const completed = safeItems.filter(t => !t?.pending);
    const map = new Map<string, { label: string; total: number; items: Transaction[] }>();
    for (const t of completed) {
      const d = new Date(t.date);
      const y = isNaN(d.getTime()) ? '0000' : String(d.getFullYear());
      const m = isNaN(d.getTime()) ? '00' : String(d.getMonth() + 1).padStart(2, '0');
      const key = `${y}-${m}`;
      const label = isNaN(d.getTime()) ? 'Month' : new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(d);
      const entry = map.get(key) ?? { label, total: 0, items: [] };
      entry.items.push(t);
      entry.total += Number(t.amount || 0);
      map.set(key, entry);
    }
    this.completedGroups = Array.from(map.entries())
      .sort((a, b) => a[0] < b[0] ? 1 : -1) // newest first
      .map(([key, v]) => ({ key, ...v }));
  }

  // ---- Type helpers to switch cards ----
  isCheckTransaction(t: Transaction): boolean {
    const type = String(t?.type ?? '').toUpperCase();
    const desc = String(t?.description ?? '').toUpperCase();
    const cat  = String(t?.category ?? '').toUpperCase();
    return type.includes('CHECK') || cat.includes('CHECK') || /CHECK\s*#?\d+/i.test(desc);
  }

  isMobileDeposit(t: Transaction): boolean {
    const type = String(t?.type ?? '').toUpperCase();
    const desc = String(t?.description ?? '').toUpperCase();
    return type.includes('MOBILE') || desc.includes('MOBILE DEPOSIT');
  }

  // Normalize backend types (e.g., TRANSFER, ACHPAYMENT) to icon token names
  iconType(t: Transaction): string {
    const rawType = String(t?.type ?? '').toUpperCase();
    const direction = String(t?.direction ?? '').toUpperCase();
    if (rawType.includes('ACH')) return 'ach';
    if (rawType.includes('BILL')) return 'billpay';
    if (this.isCheckTransaction(t)) return 'check';
    if (rawType.includes('LOAN')) return 'loan';
    if (rawType.includes('TRANSFER')) return direction === 'CREDIT' ? 'credit' : 'debit';
    if (direction === 'CREDIT') return 'credit';
    if (direction === 'DEBIT') return 'debit';
    return 'default';
  }

  openFilters() { this.filtersOpen = !this.filtersOpen; }
  applyFilters(f: TxbFilterState) {
    this.filters = f;
    if (!this.accountId) return;
    // Convert TxbFilterState to SDK FilterData then to SearchFilter[]
    const uiFilters = this.buildUiFiltersFromTxb(f, this.query);
    const searchFilters = buildSearchFiltersFromUi(uiFilters, { currencySymbol: '$' });

    // When no filters/query provided, fall back to plain list
    const hasFilters = (searchFilters?.length ?? 0) > 0;
    const obs = hasFilters
      ? this.facade.searchTransactions(this.accountId, searchFilters)
      : this.facade.listTransactions(this.accountId);

    obs.subscribe(page => {
      this.all = page.items ?? [];
      this.partition();
    });
    this.filtersOpen = false;
  }

  private buildUiFiltersFromTxb(f: TxbFilterState, q: string) {
    // Defaults from initial UI model – when unchanged, do not include in payload
    const DEF = {
      transactionType: 'All Transactions',
      category: 'All Categories',
      dates: 'Past 90 Days',
      amountFrom: '$0.00',
      amountTo: '$500.00',
      checkNumberFrom: '0000',
      checkNumberTo: '1234'
    };

    // transaction type mapping (only include if not default)
    let type: string | undefined;
    const tRaw = (f?.transactionType || '').toString();
    if (tRaw && tRaw !== DEF.transactionType) {
      const t = tRaw.toLowerCase();
      if (t.includes('debit')) type = 'DEBIT';
      else if (t.includes('credit')) type = 'CREDIT';
    }

    // period mapping: "Past 30 Days" => '30' (skip default range)
    let periodType: string | undefined;
    const datesRaw = (f?.dates || '').toString();
    if (datesRaw && datesRaw !== DEF.dates) {
      const m = datesRaw.match(/(\d{1,3})/);
      if (m) periodType = m[1];
    }

    // amount combined (skip if both defaults)
    let executedAmount: string | undefined;
    const fromA = (f?.amountFrom || '').toString().trim();
    const toA = (f?.amountTo || '').toString().trim();
    const amountsAreDefault = fromA === DEF.amountFrom && toA === DEF.amountTo;
    if (!amountsAreDefault) {
      if (fromA && toA) executedAmount = `${fromA}-${toA}`;
      else if (fromA) executedAmount = `> ${fromA}`;
      else if (toA) executedAmount = `< ${toA}`;
    }

    // check number combined (skip if both defaults)
    let checkNumber: string | undefined;
    const fromC = (f?.checkNumberFrom || '').toString().trim();
    const toC = (f?.checkNumberTo || '').toString().trim();
    const checksAreDefault = fromC === DEF.checkNumberFrom && toC === DEF.checkNumberTo;
    if (!checksAreDefault) {
      if (fromC && toC) checkNumber = `${fromC}-${toC}`;
      else if (fromC) checkNumber = `> ${fromC}`;
      else if (toC) checkNumber = `< ${toC}`;
    }

    // description/keywords
    const description = (q || '').trim() || undefined;

    return { type, periodType, executedAmount, checkNumber, description } as any;
  }
  onAddNew(){
        // TODO: trigger data reload with this.filters + this.query

  }

  openDetail(t: Transaction) {
    if (!t) return;
    const currency = t.currencyCode || 'USD';
    const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const amountNum = Number(t.amount || 0);
    const amountStr = `${amountNum >= 0 ? '+ ' : '- '}${fmt.format(Math.abs(amountNum))}`;
    const balanceNum = Number(t.runningBalance ?? 0);
    const balanceStr = fmt.format(balanceNum);
    const d = (iso?: string | Date) => {
      const date = iso ? new Date(iso) : new Date();
      if (isNaN(date.getTime())) return '';
      return new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).format(date);
    };

    const typeKey = this.iconType(t);
    const cssVar = this.cssVarForIcon(typeKey);
    const iconUrl = this.readCssVarUrl(cssVar);

    this.openDialog(TxbCdkDialogComponent, {
      data: {
        component: TxbTransactionDetailComponent as any,
        props: {
          amount: amountStr,
          balance: balanceStr,
          created: d(t.date),
          executed: d(t.date),
          posted: d(t.date),
          iconSrc: iconUrl || undefined
        }
      },
      width: 'auto',
      height: 'auto',
      ariaLabel: 'Transaction details',
      panelClass: [
        'w-[90vw]','max-w-[90vw]','max-h-[90vh]',
        'sm:w-[480px]','sm:h-auto',
        'm-0','rounded','border-none','shadow','bg-surface-0',
        'flex','flex-col'
      ],
      backdropClass: ['cdk-overlay-dark-backdrop', 'bg-black/50'],
      closeOnBackdrop: true
    });
  }

  private cssVarForIcon(kind: string): string {
    switch ((kind || 'default').toLowerCase()) {
      case 'ach': return '--ds-transaction-icon-ach-url';
      case 'billpay': return '--ds-transaction-icon-billpay-url';
      case 'check': return '--ds-transaction-icon-check-url';
      case 'credit': return '--ds-transaction-icon-credit-url';
      case 'debit': return '--ds-transaction-icon-debit-url';
      case 'loan': return '--ds-transaction-icon-loan-url';
      default: return '--ds-transaction-icon-default-url';
    }
  }

  private readCssVarUrl(varName: string): string {
    try {
      const raw = getComputedStyle(this.doc.documentElement).getPropertyValue(varName).trim();
      if (!raw) return '';
      return raw.replace(/(^url\(|\)$|["'])/g, '');
    } catch {
      return '';
    }
  }
}


