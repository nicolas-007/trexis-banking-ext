import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewEncapsulation
} from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Subscription } from 'rxjs';

// Atoms
import { TxbTextLabelComponent } from '../../atoms/text-label/txb-text-label.component';
import { TxbLinkButtonComponent } from '../../atoms/link-button/txb-link-button.component';

@Component({
  selector: 'txb-account-number-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, TxbTextLabelComponent, TxbLinkButtonComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="inline-flex flex-col items-center px-4 py-0 w-full">
      <div class="inline-flex flex-col items-start gap-6 py-4 w-full max-w-[358px]">
        <!-- Back link -->
        <nav class="flex w-full items-center" aria-label="Breadcrumb">
          <txb-link-button
            [label]="backLabel"
            [iconSrc]="backIconSrc"
            (clicked)="back.emit()"
            [ariaLabel]="backAriaLabel || backLabel"
          ></txb-link-button>
        </nav>

        <!-- Field group -->
        <div class="flex flex-col items-start gap-2 w-full">
          <label [for]="inputId" class="inline-flex items-center gap-2.5">
            <txb-text-label [text]="label" size="sm" colorClass="text-text-primary" />
          </label>

            <input
              pInputText
              [id]="inputId"
              type="text"
              [value]="valueControl.value"
              [placeholder]="placeholder"
              (input)="onRawInput($event)"
              [maxLength]="maxLength"
              pattern="\\d*"
              inputmode="numeric"
              autocomplete="off"
              aria-label="Account Number"
              class="w-full px-3.5 py-3 rounded border border-gray-300 outline-none text-base text-text-primary placeholder:text-text-secondary"
            />
            <!-- <button
              type="button"
              class="w-6 h-6 flex-shrink-0 grid place-items-center rounded hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-500"
              (click)="clear()"
              [attr.aria-label]="clearAriaLabel"
            >
              <i class="pi pi-times-circle text-text-secondary text-base" aria-hidden="true"></i>
            </button> -->
        </div>

        <!-- Help text -->
        <p class="text-xs text-text-secondary w-full">
          {{ description }}
        </p>
      </div>
    </div>
  `
})
export class TxbAccountNumberFormComponent implements OnInit, OnChanges, OnDestroy {
  /** Current value; digits only. */
  @Input() value: string = '987654321';
  @Output() valueChange = new EventEmitter<string>();

  /** Field presentation */
  @Input() label = 'Account Number';
  @Input() placeholder = 'Account Number';
  @Input() inputId = 'account-number-input';

  /** Back link */
  @Input() backLabel = 'Back to Routing Number';
  @Input() backIconSrc = '/assets/trexis/icons/ui-back.svg';
  @Input() backAriaLabel?: string;
  @Output() back = new EventEmitter<void>();

  /** Help copy */
  @Input() description =
    'This number is a unique nine-digit number that functions as an address for your bank, which is the first set of numbers at the bottom of your checks.';

  /** Behavior */
  @Input() maxLength = 17; // typical max for account numbers
  @Input() clearAriaLabel = 'Clear account number';

  valueControl = new FormControl<string>('', { nonNullable: true });
  private sub?: Subscription;

  ngOnInit(): void {
    this.valueControl.setValue(this.sanitize(this.value), { emitEvent: false });
    this.sub = this.valueControl.valueChanges.subscribe(v => {
      const digits = this.sanitize(v);
      if (digits !== v) {
        this.valueControl.setValue(digits, { emitEvent: false });
      }
      this.valueChange.emit(digits);
    });
  }

  ngOnChanges(ch: SimpleChanges): void {
    if (ch['value'] && !ch['value'].firstChange) {
      this.valueControl.setValue(this.sanitize(this.value), { emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onRawInput(ev: Event) {
    const el = ev.target as HTMLInputElement;
    this.valueControl.setValue(this.sanitize(el.value));
  }

  clear() {
    this.valueControl.setValue('');
  }

  private sanitize(s: string | null | undefined): string {
    const digits = (s ?? '').replace(/\D+/g, '');
    return digits.slice(0, Math.max(1, this.maxLength));
  }
}


