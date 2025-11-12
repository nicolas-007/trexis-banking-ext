import { Component, OnInit, ViewEncapsulation, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';
import { Subscription } from 'rxjs';

import { AccountsTransactionsFacade } from '@trexis/business-accounts-transactions-sdk';
import { WorkspaceFacade } from '@trexis/business-workspace-sdk';
import type { Account } from '@trexis/domain-accounts-transactions-models';
import { MOCK_SECTIONS } from './accounts-list.mock';
import { TxbAccountCardFullComponent } from '@trexis/ui-sdk';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'trexis-accounts-list-page',
  encapsulation: ViewEncapsulation.Emulated,
  imports: [CommonModule, TxbAccountCardFullComponent, SkeletonModule],
  templateUrl: './accounts-list.page.html'
})
export class AccountsListPage implements OnInit {
  private facade = inject(AccountsTransactionsFacade);
  private workspace = inject(WorkspaceFacade);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  readonly loading = signal(false);
  readonly accounts = signal<Account[]>([]);
  readonly accountSections = signal<
    { id: string; title: string; currency: string; total: number; accounts: Account[] }[]
  >([]);
  readonly filters = ['All', 'Filter One', 'Filter Two', 'Filter Three'];
  readonly activeFilter = signal(0);
  readonly view = signal<'list' | 'grid'>('list');
  readonly five = [0, 0, 0, 0, 0];

  async ngOnInit() {
    await this.load();
  }

  private async load() {
    this.loading.set(true);
    try {
      const workspaceId = await new Promise<string | null>((resolve) => {
        let sub: Subscription | undefined;
        sub = this.workspace.selectedId().subscribe(id => {
          resolve(id);
          sub?.unsubscribe();
        });
      });

      if (!workspaceId) {
        console.warn('[AccountsListPage] No workspace selected; using mock sections.');
        this.accountSections.set(MOCK_SECTIONS as any);
        return;
      }

      let accounts: Account[] = [];
      try {
        accounts = await new Promise<Account[]>((resolve, reject) => {
          let sub: Subscription | undefined;
          sub = this.facade.listAccounts(workspaceId).subscribe({
            next: a => { resolve(a); sub?.unsubscribe(); },
            error: err => { reject(err); sub?.unsubscribe(); }
          });
        });
      } catch (err) {
        console.error('[AccountsListPage] Failed to load accounts', err);
        accounts = [];
      }

      this.accounts.set(accounts);
      this.accountSections.set(groupAccountsIntoSections(accounts));
    } finally {
      this.loading.set(false);
    }
  }

  total = computed(() =>
    this.accounts().reduce((s, a) => s + (a.balances?.available ?? 0), 0)
  );

  openAccount(account: Account) {
    // Navigate to /:acctId/details
    this.router.navigate([account.id, 'transactions'], { relativeTo: this.route });
  }

  onCardClick(evt: MouseEvent, account: Account) {
    const target = evt.target as HTMLElement;
    // If kebab button or interactive child was clicked, don't treat as navigation
    if (target.closest('p-button') || target.closest('button') || target.closest('a')) {
      return;
    }
    this.openAccount(account);
  }

  onCardKeydown(evt: KeyboardEvent, account: Account) {
    const key = evt.key.toLowerCase();
    if (key === 'enter' || key === ' ') {
      evt.preventDefault();
      this.openAccount(account);
    }
  }

  setView(v: 'list' | 'grid') {
    this.view.set(v);
  }

  byAccountId = (_: number, account: Account) => account.id;
  trackSection = (_: number, s: { id: string }) => s.id;

  accountTypeOf(account: Account): 'CHECKING' | 'SAVINGS' | 'CREDIT_CARD' | 'LOAN' | 'INVESTMENT' {
    const t = (account as any).type || account.productType || 'CHECKING';
    const upper = String(t).toUpperCase();
    if (upper === 'SAVINGS') return 'SAVINGS';
    if (upper === 'CREDIT_CARD' || upper === 'CREDITCARD' || upper === 'CREDIT') return 'CREDIT_CARD';
    if (upper === 'LOAN') return 'LOAN';
    if (upper === 'INVESTMENT') return 'INVESTMENT';
    return 'CHECKING';
  }

  getAccountName(account: Account): string {
    return account.title || account.id || 'Unnamed Account';
  }

  getAccountNumber(account: Account): string {
    return account.maskedNumber ? `...${account.maskedNumber}` : '****';
  }

  getAccountBalance(account: Account, currency: string): string {
    const balance = account.balances?.available ?? 0;
    return `${balance.toFixed(2)} ${currency}`;
  }
}

function groupAccountsIntoSections(accounts: Account[]) {
  const byType = new Map<string, Account[]>();
  for (const a of accounts) {
    const key = a.productType ?? 'OTHER';
    byType.set(key, [...(byType.get(key) ?? []), a]);
  }
  return Array.from(byType.entries()).map(([type, items], i) => ({
    id: `${type}-${i}`,
    title: type,
    currency: 'USD',
    total: items.reduce((s, x) => s + (x.balances?.available ?? 0), 0),
    accounts: items,
  }));
}


