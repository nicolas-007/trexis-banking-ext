import { CommonModule, DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  ViewEncapsulation,
  inject
} from '@angular/core';
import { DynamicDialogConfig } from 'primeng/dynamicdialog';

export interface TxbTransactionDetailData {
  amount: string;   // e.g. "+ $20.00" or "-$15.25"
  balance: string;  // e.g. "$23,456.78"
  created: string;  // "Apr 30, 2024"
  executed: string; // "Apr 30, 2024"
  posted: string;   // "May 01, 2024"
  iconSrc?: string; // optional; theme default if not provided
}

/**
 * Atomic: Transaction detail display (amount + meta fields).
 * - Auto color amount: green (success) when positive, red (error) when negative.
 * - Icon falls back to `--ds-transaction-icon-default-url` theme var.
 * - Tailwind-only. No extra CSS.
 */
@Component({
  selector: 'txb-transaction-detail',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <article
      class="flex items-start p-4 bg-surface-0 rounded shadow-sm w-full"
      aria-label="Transaction detail"
    >
      <!-- Icon -->
      <img
        class="w-9 h-9 mr-3"
        [src]="iconUrl"
        alt="Transaction icon"
        aria-hidden="true"
      />

      <!-- Amount + details (right aligned like original) -->
      <div class="ml-auto inline-flex flex-col items-end gap-1 w-full">
        <h1 class="text-2xl font-semibold" [ngClass]="amountClass()">
          {{ amount }}
        </h1>

        <p class="text-xs">
          <span class="text-text-secondary">Balance:</span>
          <span class="text-text-primary"> {{ balance }}</span>
        </p>
        <p class="text-xs">
          <span class="text-text-secondary">Created:</span>
          <span class="text-text-primary"> {{ created }}</span>
        </p>
        <p class="text-xs">
          <span class="text-text-secondary">Executed:</span>
          <span class="text-text-primary"> {{ executed }}</span>
        </p>
        <p class="text-xs">
          <span class="text-text-secondary">Posted:</span>
          <span class="text-text-primary"> {{ posted }}</span>
        </p>
      </div>
    </article>
  `
})
export class TxbTransactionDetailComponent {
  private document = inject(DOCUMENT);
  private ddConfig = inject(DynamicDialogConfig, { optional: true });

  // Inputs (defaults mirror an example)
  @Input() amount   = '+ $20.00';
  @Input() balance  = '$23,456.78';
  @Input() created  = 'Apr 30, 2024';
  @Input() executed = 'Apr 30, 2024';
  @Input() posted   = 'May 01, 2024';
  @Input() iconSrc?: string;

  /** Optional bulk setter */
  @Input() set data(d: TxbTransactionDetailData | undefined) {
    if (!d) return;
    this.amount   = d.amount   ?? this.amount;
    this.balance  = d.balance  ?? this.balance;
    this.created  = d.created  ?? this.created;
    this.executed = d.executed ?? this.executed;
    this.posted   = d.posted   ?? this.posted;
    this.iconSrc  = d.iconSrc  ?? this.iconSrc;
  }

  constructor() {
    // If rendered inside TxbDynamicDialogComponent, allow passing data via DynamicDialogConfig
    const payload = this.ddConfig?.data?.data as TxbTransactionDetailData | undefined;
    if (payload) {
      this.data = payload;
    }
  }

  get iconUrl(): string {
    if (this.iconSrc) return this.iconSrc;
    // Theme default via token
    try {
      const themed = getComputedStyle(this.document.documentElement)
        .getPropertyValue('--ds-transaction-icon-default-url')
        .trim();
      if (themed) return themed.replace(/(^url\(|\)$|["'])/g, '');
    } catch {}
    return '/assets/trexis/icons/transaction-default.svg';
  }

  amountClass(): string {
    const n = this.parseAmountNumber(this.amount);
    if (n === null) return 'text-text-primary';
    if (n > 0) return 'text-success-600';
    if (n < 0) return 'text-error-600';
    return 'text-text-primary';
  }

  private parseAmountNumber(raw: string): number | null {
    if (!raw) return null;
    let s = raw.replace(/[^\d.,\-]/g, '');
    const hasDot = s.includes('.');
    const hasComma = s.includes(',');
    if (hasComma && hasDot) s = s.replace(/,/g, '');
    else if (hasComma && !hasDot) s = s.replace(',', '.');
    s = s.replace(/(?!^)-/g, '');
    if (s === '-' || s === '.' || s === '-.') return null;
    const num = Number(s);
    return isFinite(num) ? num : null;
  }
}


