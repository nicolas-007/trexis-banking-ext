import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'txb-account-card',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="flex items-start relative" [ngClass]="widthClass">
      <ng-container *ngIf="variant !== 'cta'; else ctaTpl">
        <!-- left rail -->
        <div class="relative self-stretch w-1 rounded-l" [ngClass]="railClass" aria-hidden="true"></div>

        <!-- card body -->
        <button
          type="button"
          class="flex flex-col items-start gap-1.5 px-3.5 py-2.5 relative flex-1 text-left bg-surface-0 rounded-r shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500"
          (click)="selected.emit()"
          [disabled]="disabled"
          [attr.aria-disabled]="disabled || null"
        >
          <div class="w-full">
            <div class="flex items-start gap-6 w-full">
              <div class="flex flex-col items-start gap-0.5 min-w-0">
                <div class="inline-flex items-center gap-1.5">
                  <img class="w-[9px] h-[9px]" [src]="iconUrl" alt="" aria-hidden="true" />
                  <p class="text-sm text-text-primary">
                    <span class="font-bold">{{ scopeLabel }}</span>
                    <span class="text-xs text-text-primary"> — {{ accountLabel }}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </button>
      </ng-container>

      <ng-template #ctaTpl>
        <button type="button"
                class="w-96 h-20 px-3.5 py-3 rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)] inline-flex justify-start items-center gap-3.5 focus:outline-none"
                [ngClass]="railClass"
                (click)="selected.emit()"
                [disabled]="disabled"
                [attr.aria-disabled]="disabled || null">
          <span class="w-6 h-6 grid place-items-center" aria-hidden="true">
          <img class="inline-block bg-no-repeat bg-center bg-contain" style="width:1.5rem;height:1.5rem" [src]="ctaIconClass" alt="" aria-hidden="true" />

            <!-- <span class="inline-block bg-no-repeat bg-center bg-contain"
                  [ngClass]="ctaIconClass"
                  style="width:1.5rem;height:1.5rem"></span> -->
          </span>
          <span class="flex-1 inline-flex flex-col justify-center items-start">
            <span class="w-full text-center justify-center text-white text-lg font-bold">{{ ctaTitle }}</span>
          </span>
        </button>
      </ng-template>
    </div>
  `
})
export class TxbAccountCardComponent {
  /** Left-bolded “scope” label (e.g., External) */
  @Input() scopeLabel = 'External';

  /** Account label (e.g., Chase Checking …9534) */
  @Input() accountLabel = 'Chase Checking …9534';

  /** Small leading icon */
  @Input() iconUrl = '/assets/trexis/icons/arrow-vector.svg';

  /** Width class for container; keep original width by default */
  @Input() widthClass = 'w-full';

  /** Rail color class (tokenized) */
  @Input() railClass = 'bg-card-rail'; // maps to --ds-card-rail-color

  /** Disabled state (disables click) */
  @Input() disabled = false;

  /** Emits when the card is clicked */
  @Output() selected = new EventEmitter<void>();

  /** Variant: default account card or CTA panel */
  @Input() variant: 'default' | 'cta' = 'default';

  /** CTA-specific title */
  @Input() ctaTitle = 'Make a New Payment';

  /** CTA-specific icon class (maps to themed background) */
  @Input() ctaIconClass = 'move-money-svg';
}


