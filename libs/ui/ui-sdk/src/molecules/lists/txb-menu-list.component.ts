import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';

export interface TxbMenuItem {
  label: string;
  badge?: string | number;
  leadingIconUrl?: string;
  trailingIconUrl?: string;
  chevron?: boolean;
  routerLink?: any[] | string;
  queryParams?: Record<string, any>;
  disabled?: boolean;
}

/**
 * Usage (Manage Accounts actions):
 *
 * <txb-menu-list
 *   [title]="'Account Services & Tools'"
 *   [items]="[
 *     { label: 'Manage Alerts',  badge: 8,  chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' },
 *     { label: 'View Statements', chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' },
 *     { label: 'Order Checks',    chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' }
 *   ]"
 *   (itemClick)="onAccountMenuItemClicked($event)">
 * </txb-menu-list>
 */
@Component({
  selector: 'txb-menu-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
  <section class="w-full mb-3">
    <header *ngIf="title" class="mb-2">
      <h2 class="text-sm text-text-primary font-medium">{{ title }}</h2>
    </header>

    <nav class="rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)] overflow-hidden bg-surface-0 border border-gray-200">
      <ng-container *ngFor="let item of items; let first = first">
        <!-- divider (no border-b) -->
        <div class="h-px bg-gray-200 mx-3.5" *ngIf="!first"></div>

        <!-- Router link item -->
        <a *ngIf="item.routerLink && !item.disabled"
           [routerLink]="item.routerLink" [queryParams]="item.queryParams"
           class="flex items-center gap-3 px-3 py-3 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 transition"
           role="button" tabindex="0"
           (click)="itemClick.emit(item)">
          <img *ngIf="item.leadingIconUrl" [src]="item.leadingIconUrl" alt="" aria-hidden="true" class="w-5 h-5"/>
          <div class="flex-1 text-text-primary">{{ item.label }}</div>
          <div *ngIf="item.badge !== undefined" class="text-text-primary">{{ item.badge }}</div>
          <img *ngIf="item.chevron !== false"
               [src]="item.trailingIconUrl || defaultChevronUrl" alt=""
               aria-hidden="true" class="w-[25px] h-[25px]"/>
        </a>

        <!-- Non-link / disabled item -->
        <div *ngIf="!item.routerLink || item.disabled"
             class="flex items-center gap-3 px-3 py-3 bg-surface-0"
             (click)="!item.disabled && itemClick.emit(item)"
             [attr.role]="item.disabled ? null : 'button'"
             [attr.tabindex]="item.disabled ? null : 0"
             (keydown)="onKey($event, item)">
          <img *ngIf="item.leadingIconUrl" [src]="item.leadingIconUrl" alt="" aria-hidden="true" class="w-5 h-5"/>
          <div class="flex-1 text-text-primary">{{ item.label }}</div>
          <div *ngIf="item.badge !== undefined" class="text-text-primary">{{ item.badge }}</div>
          <img *ngIf="item.chevron !== false"
               [src]="item.trailingIconUrl || defaultChevronUrl" alt=""
               aria-hidden="true" class="w-[25px] h-[25px]"/>
        </div>
      </ng-container>
    </nav>
  </section>
`

})
export class TxbMenuListComponent {
  @Input() title = '';
  @Input() items: TxbMenuItem[] = [];
  @Input() defaultChevronUrl = '/assets/trexis/icons/ui-chevron-right.svg';

  @Output() itemClick = new EventEmitter<TxbMenuItem>();

  onKey(e: KeyboardEvent, item: TxbMenuItem) {
    if (item.disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.itemClick.emit(item);
    }
  }
}


