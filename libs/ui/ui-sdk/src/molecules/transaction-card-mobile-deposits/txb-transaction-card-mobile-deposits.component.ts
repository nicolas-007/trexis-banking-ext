import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input
} from '@angular/core';

@Component({
  selector: 'txb-transaction-card-mobile-deposits',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="relative w-full max-w-[358px] sm:max-w-none sm:w-full shadow-[0px_2px_5px_0px_rgba(0,0,0,0.15)]"
      [attr.data-model-id]="'2085:983'"
      [attr.aria-label]="title + ' total ' + totalAmount"
      role="region"
    >
      <div class="absolute left-0 top-2 w-[95.8%] h-[74px] bg-surface-50 rounded shadow-sm -z-10"></div>

      <!-- Foreground card -->
      <div class="flex items-center gap-3.5 px-3.5 py-3 bg-surface-0 rounded shadow-sm">
        <!-- Leading icon built from two overlaid assets (keeps your original art direction) -->
        <div class="relative w-[25px] h-[25px]" role="img" aria-label="Transaction icon">
          <div class="absolute inset-0 top-[20%] h-[62.8%]">
            <div
              class="absolute w-[92.86%] h-[85.31%] top-0 left-[7.14%] bg-no-repeat bg-center bg-contain"
              [style.backgroundImage]="iconSubtractBg()"
              aria-hidden="true"
            ></div>
            <div
              class="absolute w-[89.29%] h-[82.94%] top-[17.06%] left-0 bg-no-repeat bg-center bg-contain"
              [style.backgroundImage]="iconVectorBg()"
              aria-hidden="true"
            ></div>
          </div>
        </div>

        <!-- Body -->
        <div class="flex flex-col items-start gap-1 flex-1">
          <!-- Header row -->
          <header class="flex items-start justify-between gap-2 w-full">
            <h2 class="text-base leading-5 font-medium text-text-primary flex-1 min-w-0 pr-2 break-words">
              {{ title }}
            </h2>

            <div
              class="w-[91px] sm:w-[110px] md:w-[120px] text-right text-base leading-[20.8px] text-text-primary tabular-nums"
              aria-label="Total amount"
            >
              {{ totalAmount }}
            </div>
          </header>

          <!-- Detail rows -->
          <dl class="flex items-start justify-between w-full gap-3">
            <!-- Left: count on hold -->
            <div class="text-sm leading-none">
              <span class="font-medium text-text-primary">{{ onHoldCount }}</span>
              <span class="text-text-secondary"> on hold</span>
            </div>

            <!-- Right: Released & On Hold amounts -->
            <div class="text-right space-y-1 w-[126px]">
              <div class="text-xs leading-4">
                <dt class="inline text-text-secondary">Released:</dt>
                <dd class="inline text-text-primary ml-1">{{ releasedAmount }}</dd>
              </div>
              <div class="text-xs leading-4">
                <dt class="inline text-text-secondary">On Hold:</dt>
                <dd class="inline text-text-primary ml-1">{{ onHoldAmount }}</dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </article>
  `
})
export class TxbTransactionCardMobileDepositsComponent {
  @Input() title = 'Mobile Deposits';
  @Input() totalAmount = '$6,525.00';
  @Input() releasedAmount = '$5,525.00';
  @Input() onHoldAmount = '$1,000.00';
  @Input() onHoldCount = 20;

  /** Icon parts (two layered images) */
  @Input() iconSubtract = '';
  @Input() iconVector   = '';

  iconSubtractBg(): string {
    const explicit = this.iconSubtract?.trim();
    if (explicit) return `url(${explicit})`;
    const themed = getComputedStyle(document.documentElement).getPropertyValue('--ds-mobile-deposits-subtract-url').trim();
    return themed ? `url(${themed})` : 'url(/assets/trexis/icons/mobile-deposits-subtract.svg)';
  }

  iconVectorBg(): string {
    const explicit = this.iconVector?.trim();
    if (explicit) return `url(${explicit})`;
    const themed = getComputedStyle(document.documentElement).getPropertyValue('--ds-mobile-deposits-vector-url').trim();
    return themed ? `url(${themed})` : 'url(/assets/trexis/icons/mobile-deposits-vector.svg)';
  }
}


