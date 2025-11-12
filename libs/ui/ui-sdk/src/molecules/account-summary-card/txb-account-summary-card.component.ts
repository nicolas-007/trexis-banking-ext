import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input
} from '@angular/core';

@Component({
  selector: 'txb-account-summary-card',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <article
      class="relative w-full"
      role="region"
      [attr.aria-label]="ariaLabel"
    >
      <div class="w-full h-[116px] bg-surface-0 rounded shadow-sm"></div>

      <!-- Skeleton state -->
      <ng-container *ngIf="loading; else contentTpl">
        <div class="absolute top-5 left-4 inline-flex flex-col items-start gap-2" aria-busy="true">
          <div class="h-3 w-28 bg-surface-200 rounded animate-pulse"></div>
          <div class="h-10 w-40 bg-surface-200 rounded animate-pulse"></div>
          <div class="h-3 w-36 bg-surface-200 rounded animate-pulse"></div>
        </div>
      </ng-container>

      <ng-template #contentTpl>
        <div class="absolute top-5 left-4 inline-flex flex-col items-start gap-1.5">
          <p class="text-xs text-text-secondary">
            {{ availableLabel }}
          </p>

          <p class="text-[32px] leading-8 text-text-primary">
            {{ availableBalance }}
          </p>

          <p class="text-xs text-text-secondary">
            {{ currentPrefix }} {{ currentBalance }}
          </p>
        </div>
      </ng-template>
    </article>
  `
})
export class TxbAccountSummaryCardComponent {
  /** A11y */
  @Input() ariaLabel = 'Account Summary';

  /** Labels (brand/UI copy can be overridden) */
  @Input() availableLabel = 'Available Balance';
  @Input() currentPrefix = 'Current Balance =';

  /** Values */
  @Input() availableBalance = '$23,456.78';
  @Input() currentBalance = '$23,789.01';
  @Input() loading = false;
}


