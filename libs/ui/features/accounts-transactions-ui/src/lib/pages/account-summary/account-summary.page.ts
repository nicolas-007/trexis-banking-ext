import { Component, ViewEncapsulation, inject, OnInit, DestroyRef, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { TxbTabbarTabsComponent, TxbAccountSummaryCardComponent } from '@trexis/ui-sdk';
import { AccountsTransactionsFacade } from '@trexis/business-accounts-transactions-sdk';
import { WorkspaceFacade } from '@trexis/business-workspace-sdk';
import { map, filter, switchMap } from 'rxjs/operators';
import { from } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  standalone: true,
  selector: 'trexis-account-summary-page',
  imports: [CommonModule, RouterOutlet, TxbTabbarTabsComponent, TxbAccountSummaryCardComponent],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './account-summary.page.html'
})
export class AccountSummaryPage implements OnInit {
  private readonly facade = inject(AccountsTransactionsFacade);
  private readonly workspace = inject(WorkspaceFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  availableCurrency = signal('$0.00');
  currentCurrency = signal('$0.00');
  loading = () => this.facade.loading();

  ngOnInit(): void {
    // Mirror transactions-list pattern to ensure early load and route-change handling
    const selfId = this.route.snapshot.paramMap.get('acctId');
    const parentId = this.route.parent?.snapshot.paramMap.get('acctId') ?? null;
    const id = selfId ?? parentId;
    if (id) this.load(id);

    this.route.parent?.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(pm => {
        const nextId = pm.get('acctId');
        if (nextId) this.load(nextId);
      });
  }

  private load(accountId: string) {
    from(this.workspace.ensureSelected())
      .pipe(
        switchMap(wsId => this.facade.getAccountDetails(wsId, accountId)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(a => {
        const avail = Number((a as any)?.balances?.available ?? (a as any)?.balances?.availableBalance ?? 0);
        const curr = Number((a as any)?.balances?.current ?? (a as any)?.balances?.currentBalance ?? 0);
        const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
        const nextAvail = fmt.format(avail);
        const nextCurr = fmt.format(curr);
        if (nextAvail !== this.availableCurrency()) this.availableCurrency.set(nextAvail);
        if (nextCurr !== this.currentCurrency()) this.currentCurrency.set(nextCurr);
      });
  }
}


