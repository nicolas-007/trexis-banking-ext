import { Component, ViewEncapsulation, inject, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountsTransactionsFacade } from '@trexis/business-accounts-transactions-sdk';
import { ActivatedRoute } from '@angular/router';
import { TxbManageCardsToolsComponent } from '@trexis/ui-sdk';
import { map, filter, switchMap } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  standalone: true,
  selector: 'trexis-manage-cards-page',
  imports: [CommonModule, TxbManageCardsToolsComponent],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './manage-cards.page.html'
})
export class ManageCardsPage implements OnInit {
  private readonly facade = inject(AccountsTransactionsFacade);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  cards: { id: string; holderName?: string | null; number?: string | null; name?: string | null; network?: string | null; status?: string | null; attributes?: any[] }[] = [];
  vmCards: { name: string; cardNumber: string }[] = [];
  loading = true;

  ngOnInit(): void {
    const param$ = (this.route.parent?.paramMap ?? this.route.paramMap).pipe(
      map(pm => pm.get('acctId')),
      filter((id): id is string => !!id)
    );

    param$
      .pipe(
        switchMap(acctId => this.facade.listAccountCards(acctId)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(cards => {
        this.cards = Array.isArray(cards) ? cards : [];
        this.vmCards = this.cards.map((c: any) => ({
          name: String(c?.holderName || 'Card'),
          cardNumber: String(c?.number || '')
        }));
        this.loading = false;
      });
  }
}


