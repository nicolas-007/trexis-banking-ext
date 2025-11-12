import { Component, ViewEncapsulation, inject, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TxbManageCardsToolsComponent, TxbMenuListComponent, TxbMenuItem } from '@trexis/ui-sdk';
import { AccountsTransactionsFacade } from '@trexis/business-accounts-transactions-sdk';
import { ActivatedRoute } from '@angular/router';
import { map, filter, switchMap, finalize } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  standalone: true,
  selector: 'trexis-manage-account-page',
  imports: [CommonModule, TxbManageCardsToolsComponent, TxbMenuListComponent],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './manage-account.page.html'
})
export class ManageAccountPage implements OnInit {
  private readonly facade = inject(AccountsTransactionsFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  cards: { id: string; holderName?: string | null; number?: string | null; network?: string | null; name?: string | null; status?: string | null; attributes?: any[] }[] = [];
  menuItems: TxbMenuItem[] = [];
  loading = true;

  ngOnInit(): void {
    const param$ = (this.route.parent?.paramMap ?? this.route.paramMap).pipe(
      map(pm => pm.get('acctId')),
      filter((id): id is string => !!id)
    );

    param$
      .pipe(
        switchMap(acctId => {
          // ensure we show skeleton for each param change
          this.loading = true;
          return this.facade.listAccountCards(acctId).pipe(
            finalize(() => { this.loading = false; })
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(cards => {
        this.cards = Array.isArray(cards) ? cards : [];
        this.buildMenu();
      });

    // Build base menu initially (shown if no cards loaded yet)
    this.buildMenu();
  }

  get hasSingleCard(): boolean { return this.cards?.length === 1; }
  get singleCardData() {
    const c = this.cards?.[0] as any;
    if (!c) return { name: '', cardNumber: '' };
    return { name: c.holderName || 'Card', cardNumber: String(c.number || '') };
  }

  private buildMenu() {
    const items: TxbMenuItem[] = [];
    if ((this.cards?.length || 0) > 1) {
      items.push({ label: 'Manage Cards', badge: this.cards.length, chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg', routerLink: ['cards'] });
    }
    items.push(
      // { label: 'Manage Alerts',  badge: 8,  chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' },
      { label: 'View Statements',        chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' },
      // { label: 'Order Checks',           chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' }
    );
    this.menuItems = items;
  }

  onCardMenuClick(evt: any) {
    // TODO: route or open dialog
    console.log('cardMenuClick', evt);
  }

  onAccountMenuItemClicked(item: TxbMenuItem) {
    // TODO: route or open dialog
    console.log('accountMenu item', item);
  }
}


