import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { TxbFormFieldWLabelComponent } from '../../molecules/form/field-with-label/txb-form-field-w-label.component';

@Component({
  selector: 'txb-amount-frame',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TxbFormFieldWLabelComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="flex flex-col items-center justify-center gap-3.5 p-4 w-full max-w-[390px]">
      <div class="w-full">
        <txb-form-field-w-label
          [label]="label"
          [type]="'text'"
          [placeholder]="placeholder"
          [formControl]="amountControl"
          [asCurrency]="true"
          [minFractionDigits]="2"
          [maxFractionDigits]="2"
          [useGrouping]="true"
          [showCurrencySymbol]="false"
          [invalid]="amountControl.invalid && (amountControl.dirty || amountControl.touched)"
          [errorText]="resolveErrorText()"
          [inputId]="inputId"
        ></txb-form-field-w-label>
      </div>

      <p
        class="w-[358px] text-xs text-text-secondary"
        [id]="disclaimerId"
        aria-live="polite"
      >
        {{ disclaimerText }}
      </p>
    </div>
  `
})
export class TxbAmountFrameComponent {
  @Input({ required: true }) amountControl!: FormControl<string | null>;

  @Input() label = 'Amount';
  @Input() placeholder = '$0.00';
  @Input() inputId = 'amount-input';
  @Input() disclaimerId = 'amount-disclaimer';
  @Input() disclaimerText =
    'Transfers made after 5:00PM EST will be initiated lorem ipsum filler text transfer disclaimer.';

  @Input() requiredMessage = 'Amount is required';
  @Input() patternMessage = 'Enter a valid amount';

  resolveErrorText(): string | null {
    const c = this.amountControl;
    if (!c || !c.errors || !(c.dirty || c.touched)) return null;
    if (c.errors['required']) return this.requiredMessage;
    if (c.errors['pattern']) return this.patternMessage;
    const firstKey = Object.keys(c.errors)[0];
    return firstKey ? (c.errors[firstKey] as any) || 'Invalid value' : 'Invalid value';
  }
}


