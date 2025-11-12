import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input
} from '@angular/core';

@Component({
  selector: 'txb-transaction-card-check-hold',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="flex items-center gap-3.5 px-3.5 py-3 bg-surface-0 rounded shadow-[0px_2px_5px_0px_rgba(0,0,0,0.15)] w-full sm:w-full"
      [attr.aria-label]="'Transaction: ' + description"
    >
      <!-- Leading icon -->
      <div
        class="w-[25px] h-[25px] bg-no-repeat bg-center bg-contain"
        [style.backgroundImage]="iconBg()"
        role="img"
        aria-label="Check transaction icon"
        aria-hidden="true"
      ></div>

      <!-- Body -->
      <div class="flex flex-col items-start gap-1 flex-1">
        <!-- Date -->
        <time
          class="text-xs text-text-secondary"
          [attr.dateTime]="dateTimeAttr"
          >{{ displayDate }}</time
        >

        <!-- Description + Amount -->
        <div class="flex items-start justify-between gap-2 w-full">
          <h2 class="text-base leading-5 font-medium text-text-primary flex-1 min-w-0 pr-2 break-words">
            {{ description }}
          </h2>

          <div
            class="text-base leading-[20.8px] text-text-primary tabular-nums text-right w-[91px] sm:w-[110px] md:w-[120px]"
            aria-label="Total amount"
          >
            {{ amount }}
          </div>
        </div>

        <!-- Progress + right-side info -->
        <div class="flex items-start justify-between w-full gap-3">
          <!-- Left: dots + day-of -->
          <div class="flex flex-col items-start gap-1">
            <!-- Dots row -->
            <div
              class="flex items-center gap-[10px]"
              role="progressbar"
              [attr.aria-valuenow]="currentDay"
              aria-valuemin="0"
              [attr.aria-valuemax]="totalDays"
              [attr.aria-label]="'Release progress: Day ' + currentDay + ' of ' + totalDays"
            >
              <ng-container *ngFor="let _ of dots; index as i">
                <div
                  class="w-1.5 h-1.5 rounded-[3px]"
                  [class.bg-brand-600]="i < currentDay"
                  [class.bg-gray-200]="i >= currentDay"
                  aria-hidden="true"
                ></div>
              </ng-container>
            </div>

            <!-- Day X of Y -->
            <div class="text-[10px] text-text-secondary">
              Day {{ currentDay }} of {{ totalDays }}
            </div>
          </div>

          <!-- Right: Released / On Hold -->
          <div class="flex flex-col items-end w-[126px]">
            <p class="text-xs text-text-secondary">
              <span class="text-text-secondary">Released:</span>
              <span class="text-text-primary"> {{ released }}</span>
            </p>
            <p class="text-xs text-text-secondary">
              <span class="text-text-secondary">On Hold:</span>
              <span class="text-text-primary"> {{ onHold }}</span>
            </p>
          </div>
        </div>
      </div>
    </article>
  `
})
export class TxbTransactionCardCheckHoldComponent {
  @Input() date: string | Date = '5/1/2023';
  @Input() description = 'Check Deposit 1234';
  @Input() amount = '$6,525.00';

  /** Right-side details */
  @Input() released = '$5,525.00';
  @Input() onHold = '$1,000.00';

  /** Progress state */
  @Input() currentDay = 5;
  @Input() totalDays = 7;

  /** Leading icon */
  @Input() iconUrl = '';

  iconBg(): string {
    const explicit = this.iconUrl?.trim();
    if (explicit) return `url(${explicit})`;
    const themed = getComputedStyle(document.documentElement).getPropertyValue('--ds-transaction-check-icon-url').trim();
    return themed ? `url(${themed})` : 'url(/assets/trexis/icons/transaction-check.svg)';
  }

  /** Dots array for template iteration */
  get dots(): number[] {
    const n = Math.max(0, Number(this.totalDays) || 0);
    return Array.from({ length: n }, (_, i) => i);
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


