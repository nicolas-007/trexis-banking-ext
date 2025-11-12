import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/**
 * Usage:
 *
 * Explicit label:
 * <txb-transaction-month-label label="September 2025"></txb-transaction-month-label>
 *
 * From date:
 * <txb-transaction-month-label [date]="'2025-09-01'"></txb-transaction-month-label>
 *
 * With total, sticky and divider:
 * <txb-transaction-month-label
 *   [date]="'2025-09-01'"
 *   [totalAmount]="-1243.56"
 *   currencyCode="USD"
 *   [sticky]="true"
 *   [elevated]="true"
 *   [showDivider]="true"
 * ></txb-transaction-month-label>
 *
 * Compact, centered:
 * <txb-transaction-month-label [month]="10" [year]="2025" [compact]="true" align="center"></txb-transaction-month-label>
 */
@Component({
  selector: 'txb-transaction-month-label',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="flex items-center justify-between gap-2.5 relative bg-surface-150 w-full"
      [ngClass]="[
        sticky ? 'sticky top-0 z-10' : '',
        elevated ? 'shadow-sm' : '',
        compact ? 'px-3 py-1.5' : 'px-4 py-2.5'
      ]"
      role="banner"
      [attr.aria-level]="ariaLevel"
    >
      <h2 class="text-xs text-text-primary" [ngClass]="alignClass">
        {{ computedLabel || 'This Month' }}
      </h2>

      <span *ngIf="totalAmount !== null" class="text-xs font-medium text-text-secondary whitespace-nowrap">
        {{ totalAmount | currency: currencyCode:'symbol':'1.0-2' }}
      </span>
    </header>
    <div *ngIf="showDivider" class="h-px w-full bg-surface-200"></div>
  `
})
export class TxbTransactionMonthLabelComponent {
  @Input() label: string | null = null;

  @Input() date: string | Date | null = null;
  @Input() month: number | null = null;
  @Input() year: number | null = null;

  @Input() totalAmount: number | null = null;
  @Input() currencyCode = 'USD';

  @Input() sticky = false;
  @Input() elevated = false;
  @Input() compact = false;
  @Input() align: 'left' | 'center' | 'right' = 'left';
  @Input() showDivider = false;

  @Input() ariaLevel: 1 | 2 | 3 | 4 | 5 | 6 = 3;

  get alignClass(): string {
    switch (this.align) {
      case 'center': return 'text-center w-full';
      case 'right':  return 'text-right w-full';
      default:       return 'text-left';
    }
  }

  get computedLabel(): string {
    if (this.label) return this.label;

    if (this.date) {
      const d = (this.date instanceof Date) ? this.date : new Date(this.date);
      if (!isNaN(d.getTime())) {
        return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(d);
      }
    }

    if (this.month && this.year) {
      const safeMonth = Math.min(12, Math.max(1, this.month));
      const d = new Date(this.year, safeMonth - 1, 1);
      return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(d);
    }

    return 'Month';
  }
}


