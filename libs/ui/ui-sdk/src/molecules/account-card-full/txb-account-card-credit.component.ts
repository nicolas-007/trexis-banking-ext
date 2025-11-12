import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Input, Output, EventEmitter, ViewEncapsulation, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'txb-account-card-full',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <article
      class="flex w-full items-start cursor-pointer"
      role="button"
      tabindex="0"
      [attr.aria-label]="ariaLabel || 'Credit card account information'"
      (click)="selected.emit()"
    >
      <!-- Left brand rail -->
      <div class="self-stretch w-1 bg-card-rail rounded-l"></div>

      <!-- Card body -->
      <div class="flex flex-col items-end gap-2.5 px-3.5 py-2.5 flex-1 bg-surface-0 rounded-r shadow-md">
        <div class="flex flex-col items-end gap-1.5 w-full">
         <!-- Header row -->
         <header class="flex items-center justify-between w-full">
           <div class="inline-flex items-center gap-1.5">
             <img
               *ngIf="showSignal"
               class="w-[22px] h-[22px]"
               alt="Credit card icon"
               [src]="themeSignalIconUrl"
             />
             <div class="flex items-center gap-1">
               <h2 class="text-sm font-medium text-text-primary leading-5">
                 {{ cardName }} {{ subtitle }}
               </h2>
             </div>
           </div>

           <p-button
             icon="pi pi-ellipsis-h"
             [rounded]="true"
             [text]="true"
             styleClass="text-accent-500 hover:text-accent-600"
             ariaLabel="More options"
             (onClick)="more.emit()"
           />
          </header>

          <!-- Card visual + current balance (credit cards only) / Balance only (other accounts) -->
          <div class="flex items-end justify-between w-full">
            <div
              *ngIf="accountType === 'CREDIT_CARD'"
              class="relative w-[70px] h-11 bg-cover bg-center rounded"
              role="img"
              [attr.aria-label]="cardVisualAlt"
              [style.background-image]="getBackgroundImageUrl()"
            >
               <div class="absolute top-9 left-[53px] w-3.5 h-1.5 bg-card-rail"></div>
            </div>

            <div class="inline-flex flex-col items-end gap-0.5"
                 [class.w-full]="accountType !== 'CREDIT_CARD'"
                 [class.text-right]="accountType !== 'CREDIT_CARD'">
              <div
                class="text-lg font-medium text-text-primary"
                aria-label="Current balance amount"
              >
                {{ currentBalance }}
              </div>
               <div class="text-xs text-text-secondary leading-4">
                 {{ currentBalanceLabel }}
               </div>
            </div>
          </div>
        </div>

        <!-- Reward points / Secondary amount (credit cards only) -->
        <div *ngIf="accountType === 'CREDIT_CARD' && (rewardPoints || secondaryAmount)" class="flex items-start justify-between w-full">
          <div *ngIf="rewardPoints" class="inline-flex items-start gap-0.5">
            <div class="text-xs text-text-primary leading-4" aria-label="Reward points amount">
              {{ rewardPoints }}
            </div>
            <div class="text-xs text-text-secondary leading-4">
              Reward Points
            </div>
          </div>

          <div *ngIf="secondaryAmount" class="inline-flex items-start gap-0.5">
            <div class="text-xs text-text-primary leading-4" aria-label="Secondary amount">
              {{ secondaryAmount }}
            </div>
            <div class="text-xs text-text-secondary leading-4">
              {{ secondaryLabel }}
            </div>
          </div>

          <div *ngIf="!secondaryAmount && availableCredit" class="inline-flex items-start gap-0.5">
            <div class="text-xs text-text-primary leading-4" aria-label="Available credit amount">
              {{ availableCredit }}
            </div>
            <div class="text-xs text-text-secondary leading-4">
              Available Credit
            </div>
          </div>
        </div>

        <!-- Info message (credit cards only) -->
        <div
          *ngIf="accountType === 'CREDIT_CARD' && showMessage && message"
          class="flex items-center gap-1.5 px-2.5 py-2 w-full rounded border border-accent-500 bg-accent-50/15"
          role="alert"
          aria-live="polite"
        >
          <i class="pi pi-star w-[15px] h-[15px] text-accent-500" aria-hidden="true"></i>
          <p class="flex-1 text-xs text-text-primary">
            {{ message }}
          </p>
        </div>
      </div>
    </article>
  `
})
export class TxbAccountCardFullComponent {
  private document = inject(DOCUMENT);
  /** Accessibility label for the card */
  @Input() ariaLabel?: string;

  /** Title row */
  @Input() cardName = 'Business Platinum ...1123';
  @Input() subtitle?: string;
  @Input() accountType: 'CHECKING' | 'SAVINGS' | 'CREDIT_CARD' | 'LOAN' | 'INVESTMENT' = 'CREDIT_CARD';

  /** Right column (primary) */
  @Input() currentBalance = '$23,456.78';
  @Input() currentBalanceLabel = 'Current Balance';

  /** Stats row */
  @Input() rewardPoints = '1,234';
  @Input() secondaryAmount = '$23,456.78';
  @Input() secondaryLabel = 'Available Credit';
  @Input() availableCredit = '$23,456.78';

  /** Message strip */
  @Input() showMessage = true;
  @Input() message = 'This is a sample message';

  /** Small visual on the left */
  @Input() cardVisualUrl?: string;
  @Input() cardVisualAlt = 'Credit card visual';

  /** Show/hide signal bars */
  @Input() showSignal = true;

  /** Decorative / assets */
  @Input() signalIconUrl?: string;

  /** Kebab button */
  @Output() more = new EventEmitter<void>();
  /** Selected */
  @Output() selected = new EventEmitter<void>();

  /** Get theme-provided asset URLs */
  get themeCardVisualUrl(): string {
    return this.cardVisualUrl || this.getThemeAsset('--ds-card-visual-url') || '/assets/trexis/icons/card-visual.png';
  }

  get themeSignalIconUrl(): string {
    return this.signalIconUrl || this.getThemeAsset('--ds-signal-icon-url') || '/assets/trexis/icons/blue-x-icon.svg';
  }

  private getThemeAsset(varName: string): string {
    return getComputedStyle(this.document.documentElement).getPropertyValue(varName).trim();
  }

  getBackgroundImageUrl(): string {
    const url = this.themeCardVisualUrl;
    // If it's already a data URL (starts with 'url("data:'), use as-is
    if (url.startsWith('url(')) {
      return url;
    }
    // Otherwise, wrap in url()
    return `url(${url})`;
  }
}
