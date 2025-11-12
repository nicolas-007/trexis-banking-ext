import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation, inject } from '@angular/core';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';

@Component({
  selector: 'txb-confirmation-message',
  standalone: true,
  imports: [CommonModule, TxbButtonComponent],
  providers: [CurrencyPipe, DatePipe],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'inline-flex flex-col items-center gap-6 relative text-text-inverse',
    role: 'dialog',
    'aria-modal': 'true',
    'attr.aria-labelledby': 'confirmation-title',
    'attr.aria-describedby': 'confirmation-description'
  },
  template: `
    <!-- Success icon -->
    <img
      class="w-[99px] h-[99px]"
      [src]="successIconUrl"
      alt="Transfer complete checkmark"
      role="img"
    />

    <!-- Title + description -->
    <div class="w-[390px] text-center">
      <h1 id="confirmation-title"
          class="leading-[24.2px] text-3xl font-normal mb-2">
        {{ title }}
      </h1>

      <p id="confirmation-description" class="text-base leading-relaxed">
        <ng-container *ngIf="description && description.length; else defaultPhrase">
          {{ description }}
        </ng-container>
        <ng-template #defaultPhrase>
          {{ amountDisplay }} will be sent to {{ toAccount }} from {{ fromAccount }} on {{ dateDisplay }}
        </ng-template>
      </p>

      <div class="w-80 px-5 py-3.5 inline-flex justify-center items-center gap-2.5">
        <div class="justify-center">
        <txb-button
            (clicked)="ok.emit()"
            [useTailwindSkin]="true"
            [size]="'large'"
            [label]="okLabel"
          ></txb-button>
        </div>
      </div>

    </div>

    
    
  `
})
export class TxbConfirmationMessageComponent {
  private currencyPipe = inject(CurrencyPipe);
  private datePipe = inject(DatePipe);

  /** Optional custom description replacing default sentence */
  @Input() description?: string;

  /** Content inputs (typed; accept numbers/dates or preformatted strings) */
  @Input() amount: number | string = 500;
  @Input() currencyCode = 'USD';
  @Input() toAccount = 'Primary Savings …7776';
  @Input() fromAccount = 'Joint Checking …9532';
  @Input() date: Date | string = new Date('2023-05-01');

  /** Visuals & labels */
  @Input() title = 'Transfer Complete';
  @Input() okLabel = 'OK';
  @Input() successIconUrl = '/assets/trexis/icons/success-check.svg';

  /** Event when user confirms/closes */
  @Output() ok = new EventEmitter<void>();

  /** Display formatting */
  get amountDisplay(): string {
    if (typeof this.amount === 'number') {
      return this.currencyPipe.transform(this.amount, this.currencyCode, 'symbol', '1.2-2') ?? '';
    }
    return String(this.amount);
  }

  get dateDisplay(): string {
    if (this.date instanceof Date) {
      return this.datePipe.transform(this.date, 'MMMM d, y') ?? '';
    }
    const d = new Date(this.date);
    return isNaN(d.getTime())
      ? String(this.date)
      : (this.datePipe.transform(d, 'MMMM d, y') ?? String(this.date));
  }
}


