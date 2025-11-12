import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Subscription } from 'rxjs';
import { TxbTextLabelComponent } from '../../atoms/text-label/txb-text-label.component';
import { TxbLinkButtonComponent } from '../../atoms/link-button/txb-link-button.component';

@Component({
  selector: 'txb-routing-number-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, TxbTextLabelComponent, TxbLinkButtonComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="inline-flex flex-col items-center px-4 py-0 w-full">
      <div class="inline-flex flex-col items-start gap-6 py-4 w-full max-w-[358px]">
        <!-- Breadcrumb / back action -->
        <nav class="flex w-full items-center" aria-label="Breadcrumb">
          <txb-link-button
            [label]="backLabel"
            [iconSrc]="backIconSrc"
            (clicked)="back.emit()"
            [ariaLabel]="backAriaLabel || backLabel"
          ></txb-link-button>
        </nav>

        <!-- Field -->
        <div class="flex flex-col items-start gap-2 w-full">
          <label [for]="inputId" class="inline-flex items-center gap-2.5">
            <txb-text-label [text]="label" size="sm" colorClass="text-text-primary"></txb-text-label>
          </label>

          <div class="relative w-full">
            <input
              pInputText
              [id]="inputId"
              type="text"
              [value]="valueControl.value"
              [placeholder]="placeholder"
              (input)="onRawInput($event)"
              maxlength="9"
              pattern="\\d*"
              inputmode="numeric"
              autocomplete="off"
              aria-label="Routing Number"
              class="w-full px-3.5 py-3 rounded border border-gray-300 outline-none text-base text-text-primary placeholder:text-text-secondary"
            />
          </div>
        </div>

        <!-- Help text -->
        <p class="text-xs text-text-secondary w-full">
          {{ description }}
        </p>
      </div>
    </div>
  `
})
export class TxbRoutingNumberFormComponent implements OnInit, OnChanges, OnDestroy {
  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();

  @Input() label = 'Routing Number';
  @Input() placeholder = 'Routing Number';

  @Input() backLabel = 'Back to Name';
  @Input() backIconSrc = '/assets/trexis/icons/ui-back.svg';
  @Input() backAriaLabel?: string;
  @Output() back = new EventEmitter<void>();

  @Input() description =
    'This number is a unique nine-digit number that functions as an address for your bank, which is the first set of numbers at the bottom of your checks.';

  @Input() inputId = 'routing-number-input';

  valueControl = new FormControl<string>('', { nonNullable: true });
  private sub?: Subscription;

  ngOnInit() {
    this.valueControl.setValue(this.sanitize(this.value), { emitEvent: false });
    this.sub = this.valueControl.valueChanges.subscribe(v => {
      const digits = this.sanitize(v);
      if (digits !== v) {
        this.valueControl.setValue(digits, { emitEvent: false });
      }
      this.valueChange.emit(digits);
    });
  }

  ngOnChanges(ch: SimpleChanges) {
    if (ch['value'] && !ch['value'].firstChange) {
      this.valueControl.setValue(this.sanitize(this.value), { emitEvent: false });
    }
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  onRawInput(ev: Event) {
    const el = ev.target as HTMLInputElement;
    this.valueControl.setValue(this.sanitize(el.value));
  }

  private sanitize(s: string | null | undefined): string {
    const onlyDigits = (s ?? '').replace(/\D+/g, '');
    return onlyDigits.slice(0, 9);
  }
}


