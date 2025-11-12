import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  forwardRef,
  Input
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Textarea } from 'primeng/textarea';

let NEXT_ID = 0;

@Component({
  selector: 'txb-memo-input',
  standalone: true,
  imports: [CommonModule, Textarea],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TxbMemoInputComponent), multi: true }
  ],
  host: { class: 'block w-full' },
  template: `
    <div class="flex flex-col gap-2 w-full">
      <label class="text-sm text-text-primary" [attr.for]="id">{{ label }}</label>

        <textarea
          pTextarea
          [fluid]="true"
          [autoResize]="true"
          [id]="id"
          [disabled]="disabled"
          [value]="_value"
          (input)="onInput($event)"
          (blur)="markTouched()"
          [placeholder]="placeholder"
          [attr.maxlength]="maxCharacters"
          autocomplete="off"
          rows="1"
          [attr.aria-describedby]="countId"
          class="w-full px-3.5 py-3 rounded border border-gray-300 outline-none text-base text-text-primary placeholder:text-text-secondary resize-none"
        ></textarea>

      <p class="text-xs text-text-secondary" [id]="countId" aria-live="polite">
        {{ remaining }} of {{ maxCharacters }} characters remaining
      </p>
    </div>
  `
})
export class TxbMemoInputComponent implements ControlValueAccessor {
  @Input() label = 'Memo (optional)';
  @Input() placeholder = 'What is this for?';
  @Input() maxCharacters = 80;

  id = `txb-memo-${++NEXT_ID}`;
  countId = `${this.id}-count`;

  _value = '';
  disabled = false;

  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(val: string | null): void { this._value = val ?? ''; }
  registerOnChange(fn: (v: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }

  get remaining(): number { return Math.max(0, this.maxCharacters - (this._value?.length ?? 0)); }

  onInput(e: Event) {
    const v = (e.target as HTMLTextAreaElement).value;
    this._value = v.length <= this.maxCharacters ? v : v.slice(0, this.maxCharacters);
    this.onChange(this._value);
  }

  markTouched() { this.onTouched(); }
}


