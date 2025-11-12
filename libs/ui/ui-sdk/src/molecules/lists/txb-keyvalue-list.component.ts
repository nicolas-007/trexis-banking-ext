import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';

export interface TxbKvRow {
  label: string;
  value?: string | number;
  trailingIconUrl?: string;
  verified?: boolean;
  editable?: boolean;
  editIconUrl?: string;
  routerLink?: any[] | string;
  queryParams?: Record<string, any>;
  disabled?: boolean;
  isLinkRow?: boolean;
  linkLabel?: string;
  linkIconUrl?: string;
}

export interface TxbKeyValueListHeader {
  title: string;
  leadingIconUrl?: string;
}

/**
 * Usage (Account details / profile):
 *
 * <txb-keyvalue-list
 *   [header]="{ title: 'Account Details' }"
 *   [rows]="[
 *     { label: 'Nickname', value: 'Joint Checking', trailingIconUrl: '/assets/trexis/icons/ui-edit-pencil.svg' },
 *     { label: 'Account Number', value: '••••••••-4444', trailingIconUrl: '/assets/trexis/icons/ui-visibility.svg' }
 *   ]">
 * </txb-keyvalue-list>
 *
 * Link row:
 * <txb-keyvalue-list
 *   [header]="{ title: 'Security Verification Contacts', leadingIconUrl: '/assets/trexis/icons/ui-shield.svg' }"
 *   [rows]="[
 *     { label: 'Mobile Phone', value: '(555) 654-3210' },
 *     { label: 'Work Email', value: 'tony.stark@starkindustries.com' },
 *     { isLinkRow: true, linkLabel: 'To edit, go to Security Center', routerLink: ['/security'], linkIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' }
 *   ]">
 * </txb-keyvalue-list>
 *
 * Editable rows (Move Money-style):
 * <txb-keyvalue-list
 *   [rows]="[
 *     { label: 'To',     value: 'Chase Checking …7754', editable: true },
 *     { label: 'From',   value: 'Joint Checking …9534', editable: true },
 *     { label: 'Amount', value: '$3,230.00',            editable: true },
 *     { label: 'Date',   value: '1/23/2024',            editable: true }
 *   ]"
 *   (edit)="onEditField($event)">
 * </txb-keyvalue-list>
 */
@Component({
  selector: 'txb-keyvalue-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
  <section class="w-full mb-3">
    <header *ngIf="header" class="flex items-center gap-2 text-text-primary mb-2">
      <img *ngIf="header.leadingIconUrl" [src]="header.leadingIconUrl" alt="" aria-hidden="true" class="w-5 h-5" />
      <h2 class="text-sm text-text-primary font-medium">{{ header.title }}</h2>
    </header>

    <div class="rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)] overflow-hidden bg-surface-0 border border-gray-200">
      <ng-container *ngFor="let row of rows; let first = first">
        <!-- divider (no border-b) -->
        <div class="h-px bg-gray-200 mx-3.5" *ngIf="!first"></div>

        <!-- Link-style full-row action -->
        <a *ngIf="row.isLinkRow && row.routerLink && !row.disabled"
           class="flex items-center justify-between gap-2 px-3 py-3 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 transition"
           [routerLink]="row.routerLink" [queryParams]="row.queryParams"
           role="button" tabindex="0">
          <div class="text-brand-600 font-medium">{{ row.linkLabel }}</div>
          <img *ngIf="row.linkIconUrl" [src]="row.linkIconUrl" alt="" aria-hidden="true" class="w-[18px] h-[18px]"/>
        </a>

        <!-- Disabled/non-link version -->
        <div *ngIf="row.isLinkRow && (!row.routerLink || row.disabled)"
             class="flex items-center justify-between gap-2 px-3 py-3">
          <div class="text-brand-600 font-medium">{{ row.linkLabel }}</div>
          <img *ngIf="row.linkIconUrl" [src]="row.linkIconUrl" alt="" aria-hidden="true" class="w-[18px] h-[18px]"/>
        </div>

        <!-- Key–value row -->
        <div *ngIf="!row.isLinkRow"
             class="flex items-start gap-3 px-3 py-3 bg-surface-0 flex-col lg:flex-row lg:items-center">
          <div class="text-text-secondary min-w-[6rem] sm:min-w-[8rem]">
            {{ row.label }}
          </div>

            <div class="flex-1 text-right text-text-primary flex items-center justify-end gap-2">
              <ng-container *ngIf="row.value !== undefined">{{ row.value }}</ng-container>
              <div *ngIf="row.verified"
                   class="w-[18px] h-[18px] bg-no-repeat bg-center bg-contain"
                   [style.backgroundImage]="getVerifiedIconBg()"
                   aria-hidden="true"></div>
              <div *ngIf="row.trailingIconUrl && !row.verified"
                   class="w-[18px] h-[18px] bg-no-repeat bg-center bg-contain"
                   [style.backgroundImage]="'url(' + row.trailingIconUrl + ')'"></div>
             <button *ngIf="row.editable"
                    type="button"
                    class="w-6 h-6 rounded hover:bg-gray-100 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                     (click)="edit.emit(row)"
                     [attr.aria-label]="'Edit ' + row.label">
              <img [src]="row.editIconUrl || defaultEditUrl" alt="" aria-hidden="true" class="w-[18px] h-[18px]"/>
            </button>
          </div>
        </div>
      </ng-container>
    </div>
  </section>
`
})
export class TxbKeyValueListComponent {
  @Input() header?: TxbKeyValueListHeader;
  @Input() rows: TxbKvRow[] = [];
  @Input() defaultEditUrl = '/assets/trexis/icons/ui-edit-pencil.svg';
  @Input() verifiedIconUrl = '/assets/trexis/icons/ui-security-verified.svg';
  @Output() edit = new EventEmitter<TxbKvRow>();

  getVerifiedIconUrl(): string {
    try {
      const themed = getComputedStyle(document.documentElement).getPropertyValue('--ds-ui-verified-icon-url').trim();
      if (themed) return themed.replace(/"/g, '');
    } catch {}
    return this.verifiedIconUrl;
  }

  getVerifiedIconBg(): string {
    const fromInput = this.verifiedIconUrl?.trim();
    if (fromInput) return `url(${fromInput})`;
    try {
      const fromTheme = getComputedStyle(document.documentElement).getPropertyValue('--ds-ui-verified-icon-url').trim();
      return fromTheme ? `url(${fromTheme})` : 'url(/assets/trexis/icons/ui-security-verified.svg)';
    } catch {
      return 'url(/assets/trexis/icons/ui-security-verified.svg)';
    }
  }
}


