import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input
} from '@angular/core';

@Component({
  selector: 'txb-transaction-card',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="flex items-center gap-3.5 px-3.5 py-3 bg-surface-0 rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)] w-full sm:w-full"
      [attr.aria-label]="'Transaction at ' + merchantName + ' for ' + amount"
    >
      <!-- Merchant icon -->
      <div
        class="w-[25px] h-[25px] rounded bg-cover bg-center flex-shrink-0"
        role="img"
        [attr.aria-label]="merchantName + ' logo'"
        [style.backgroundImage]="getIconImage()"
      ></div>

      <!-- Details -->
      <div class="flex flex-col gap-1.5 flex-1">
        <time
          class="text-xs text-text-secondary"
          [attr.dateTime]="dateTimeAttr"
        >
          {{ displayDate }}
        </time>

        <div class="flex items-start justify-between gap-2 w-full">
          <div class="text-base font-medium text-text-primary leading-tight flex-1 min-w-0 pr-2 break-words">
            {{ merchantName }}
          </div>
          <div
            class="text-sm tabular-nums text-text-primary text-right w-[91px] sm:w-[110px] md:w-[120px]"
            aria-label="Transaction amount"
          >
            {{ amount }}
          </div>
        </div>

        <div class="flex items-start justify-between gap-2 w-full">
          <div class="text-xs text-text-secondary flex-1 min-w-0 pr-2 break-words">
            {{ category }}
          </div>
          <div
            class="text-xs tabular-nums text-text-secondary text-right w-[91px] sm:w-[110px] md:w-[120px]"
            aria-label="Account balance"
          >
            {{ balance }}
          </div>
        </div>
      </div>
    </article>
  `
})
export class TxbTransactionCardComponent {
  @Input() date: string | Date = '5/1/2023';
  @Input() merchantName = 'Starbucks Rolling Road';
  @Input() amount = '$12.00';
  @Input() category = 'Food & Drink';
  @Input() balance = '$23,456.78';
  @Input() iconUrl = '';
  /** Transaction type hint (e.g., ach, billpay, check, credit, debit, loan, default) used to select themed icon */
  @Input() transactionType: string | null = null;

  getIconImage(): string {
    const fromInput = this.iconUrl?.trim();
    if (fromInput) return `url(${fromInput})`;

    const type = String(this.transactionType || '').toLowerCase();
    const cssVar = this.resolveCssVar(type);
    const themed = this.readCssVar(cssVar);
    if (themed) return `url(${themed})`;

    const asset = this.resolveAsset(type);
    return `url(${asset})`;
  }

  private resolveCssVar(type: string): string {
    switch (type) {
      case 'ach': return '--ds-transaction-icon-ach-url';
      case 'billpay': return '--ds-transaction-icon-billpay-url';
      case 'check': return '--ds-transaction-icon-check-url';
      case 'credit': return '--ds-transaction-icon-credit-url';
      case 'debit': return '--ds-transaction-icon-debit-url';
      case 'loan': return '--ds-transaction-icon-loan-url';
      default: return '--ds-transaction-icon-default-url';
    }
  }

  private resolveAsset(type: string): string {
    switch (type) {
      case 'ach': return '/assets/trexis/icons/transaction-ach.svg';
      case 'billpay': return '/assets/trexis/icons/transaction-billpay.svg';
      case 'check': return '/assets/trexis/icons/transaction-check.svg';
      case 'credit': return '/assets/trexis/icons/transaction-credit.svg';
      case 'debit': return '/assets/trexis/icons/transaction-debit.svg';
      case 'loan': return '/assets/trexis/icons/transaction-loan.svg';
      default: return '/assets/trexis/icons/transaction-default.svg';
    }
  }

  private readCssVar(name: string): string | null {
    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || null;
    } catch {
      return null;
    }
  }

  get displayDate(): string {
    const d = this.toDate(this.date);
    if (!d) return String(this.date ?? '');
    const today = this.startOfDay(new Date());
    const that = this.startOfDay(d);

    const diffMs = that.getTime() - today.getTime();
    const diffDays = Math.round(diffMs / (24 * 60 * 60 * 1000));

    if (diffDays === 0) return 'Today';
    if (diffDays === -1) return 'Yesterday';

    return new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).format(d);
  }

  get dateTimeAttr(): string {
    const d = this.toDate(this.date);
    return d ? d.toISOString() : String(this.date ?? '');
  }

  private toDate(input: string | Date | null | undefined): Date | null {
    if (!input) return null;
    if (input instanceof Date) return isNaN(input.getTime()) ? null : input;
    const d = new Date(input);
    return isNaN(d.getTime()) ? null : d;
  }

  private startOfDay(d: Date): Date {
    const out = new Date(d);
    out.setHours(0, 0, 0, 0);
    return out;
  }
}


