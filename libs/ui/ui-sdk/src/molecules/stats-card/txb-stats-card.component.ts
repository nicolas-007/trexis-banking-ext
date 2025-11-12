import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation, ChangeDetectionStrategy, Input } from '@angular/core';

export interface TxbStatItem {
  label: string;
  value: string;
  ariaLabel?: string;
}

/**
 * Usage (Account metrics):
 *
 * <txb-stats-card
 *   title="Interest"
 *   [items]="[
 *     { label: 'Interest Rate', value: '1.1%' },
 *     { label: 'Earned this month', value: '$0.00' },
 *     { label: 'Paid YTD', value: '$0.00' }
 *   ]">
 * </txb-stats-card>
 */
@Component({
  selector: 'txb-stats-card',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section class="w-full mb-3">
      <header *ngIf="title" class="mb-3">
        <h2 class="text-sm text-text-primary font-medium">{{ title }}</h2>
      </header>

      <!-- React-like container: flex column, padding, subtle shadow, rounded -->
      <article
        class="flex flex-col items-start gap-2.5 px-4 py-3.5 bg-surface-0 rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)]"
        role="region"
        [attr.aria-label]="ariaLabel || title || 'Summary card'"
      >
        <ng-container *ngFor="let row of items; let first = first">
          <!-- optional explicit divider between rows -->
          <div *ngIf="showDividers && !first" class="h-px bg-gray-200 mx-3.5 self-stretch"></div>

          <div class="flex items-start justify-between w-full">
            <div class="text-text-secondary" [ngClass]="labelClass">
              {{ row.label }}
            </div>
            <div class="text-text-primary text-right" [ngClass]="valueClass" [attr.aria-label]="row.ariaLabel || row.value">
              {{ row.value }}
            </div>
          </div>
        </ng-container>
      </article>
    </section>
  `
})
export class TxbStatsCardComponent {
  @Input() title = 'Interest';
  @Input() ariaLabel?: string;
  @Input() items: TxbStatItem[] = [
    { label: 'Interest Rate', value: '1.1%' },
    { label: 'Earned this month', value: '$0.00' },
    { label: 'Paid YTD', value: '$0.00' }
  ];
  @Input() align: 'left' | 'right' = 'right';
  @Input() density: 'sm' | 'md' | 'lg' = 'lg';
  @Input() showDividers = false;


  get labelClass(): string {
    switch (this.density) {
      case 'sm': return 'text-sm';
      case 'md': return 'text-base';
      default:   return 'text-base';
    }
  }

  get valueClass(): string {
    switch (this.density) {
      case 'sm': return 'text-sm text-text-primary';
      case 'md': return 'text-base text-text-primary';
      default:   return 'text-base text-text-primary';
    }
  }
}


