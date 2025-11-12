import { Component, ViewEncapsulation, inject, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TxbKeyValueListComponent, TxbStatsCardComponent, TxbMenuItem, TxbKvRow, TxbToastService } from '@trexis/ui-sdk';
import { AccountsTransactionsFacade } from '@trexis/business-accounts-transactions-sdk';
import { WorkspaceFacade } from '@trexis/business-workspace-sdk';
import { ActivatedRoute } from '@angular/router';
import { from } from 'rxjs';
import { map, filter, switchMap } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Account } from '@trexis/domain-accounts-transactions-models';


@Component({
  standalone: true,
  selector: 'trexis-account-details-page',
  imports: [CommonModule, TxbKeyValueListComponent, TxbStatsCardComponent],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './account-details.page.html'
})
export class AccountDetailsPage implements OnInit {
  private readonly facade = inject(AccountsTransactionsFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly workspace = inject(WorkspaceFacade);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(TxbToastService);


  account: Account | null = null;
  maskedShown = true;
  loading = () => this.facade.loading();

  ngOnInit(): void {
    const param$ = (this.route.parent?.paramMap ?? this.route.paramMap).pipe(
      map(pm => pm.get('acctId')),
      filter((id): id is string => !!id)
    );

    param$
      .pipe(
        switchMap(acctId => from(this.workspace.ensureSelected()).pipe(
          switchMap(wsId => this.facade.getAccountDetails(wsId, acctId))
        )),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((a: Account) => (this.account = a));
  }

  onEditField(_field: unknown): void {}

  onRowAction(row: TxbKvRow): void {
    if (!row) return;
    if (row.label === 'Account Number') {
      this.onToggleMask();
      return;
    }
    if (row.label === 'Routing Number') {
      const text = String((this.account as any)?.routingNumber || (this.account as any)?.routing?.number || '');
      if (!text) return;
      try { navigator.clipboard?.writeText(text);
            this.toast.success('Routing Number Copied!');
      } catch {}
    }
  }

  async onToggleMask(): Promise<void> {
    if (!this.account) return;
    const acctId = this.account.id;
    try {
      const wsId = await this.workspace.ensureSelected();
      if (this.maskedShown) {
        console.log('[AccountDetails] Unmask click ->', { wsId, acctId });
        this.facade.unmaskAccountNumber(wsId, acctId)?.subscribe({
          next: (res) => {
            console.log('[AccountDetails] Unmask response', res);
            if (res?.number) {
              (this.account as any).number = res.number;
              (this.account as any).maskedNumber = res.number; // display full temporarily
              this.maskedShown = false;
            }
          },
          error: (err) => {
            console.error('[AccountDetails] Unmask error', err);
          }
        });
      } else {
        // Re-mask by refetching details (masked by default)
        console.log('[AccountDetails] Remask -> refetch details', { wsId, acctId });
        this.facade.getAccountDetails(wsId, acctId).subscribe(a => {
          this.account = a;
          this.maskedShown = true;
        });
      }
    } catch {}
  }

  hasInterest(): boolean {
    const a = this.account;
    if (!a) return false;
    const rate = Number((a as any)?.creditInterest?.rate ?? (a as any)?.loanInterest?.rate ?? NaN);
    const earned = Number((a as any)?.creditInformation?.interestEarnedCM ?? NaN);
    const paid = Number((a as any)?.creditInformation?.interestPaidYTD ?? NaN);
    return Number.isFinite(rate) || Number.isFinite(earned) || Number.isFinite(paid);
  }

  onCardMenuClick(evt: unknown): void {
    // TODO: route or open dialog
    console.log('cardMenuClick', evt);
  }

  onAccountMenuItemClicked(item: TxbMenuItem): void {
    // TODO: route or open dialog
    console.log('accountMenu item', item);
  }

  // ---- Helpers for template binding (avoid heavy template logic) ----
  get detailsRows(): TxbKvRow[] {
    const a = this.account as any;
    return [
      { label: 'Nickname',       value: String(a?.title || a?.name || '') },
      { label: 'Account Type',   value: String(a?.productType || a?.type || '') },
      { label: 'Account Number', value: String(a?.maskedNumber || a?.number || ''), editable: true, editIconUrl: this.maskedShown ? '/assets/trexis/icons/ui-visibility.svg' : '/assets/trexis/icons/eye-not.svg' },
      { label: 'Routing Number', value: String(a?.routingNumber || ''), editable: true, editIconUrl: '/assets/trexis/icons/ui-copy.svg' }
    ];
  }

  private toCurrency(val: number | null | undefined, code = 'USD'): string {
    const n = Number(val ?? 0);
    try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).format(n); } catch { return `$${n.toFixed(2)}`; }
  }

  get interestItems(): { label: string; value: string }[] {
    const a = this.account as any;
    const rate = (a?.creditInterest?.rate ?? a?.loanInterest?.rate ?? 0) as number;
    const earned = a?.creditInformation?.interestEarnedCM ?? 0;
    const paid = a?.creditInformation?.interestPaidYTD ?? 0;
    return [
      { label: 'Interest Rate', value: `${Number(rate || 0)}%` },
      { label: 'Earned this month', value: this.toCurrency(earned) },
      { label: 'Paid YTD', value: this.toCurrency(paid) }
    ];
  }

  get balanceItems(): { label: string; value: string }[] {
    const b = this.account?.balances;
    return [
      { label: 'Current Posted Balance', value: this.toCurrency(b?.current) },
      { label: 'Total Pending Transactions', value: '$ 0.00' },
      { label: 'Domestic wire transfers', value: 'T6QKKIWT...E2UPA' },
      { label: 'Available Balance', value: this.toCurrency(b?.available) }
    ];
  }
}


