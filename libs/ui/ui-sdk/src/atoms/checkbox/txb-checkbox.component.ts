import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy, Component, forwardRef, Input, ViewEncapsulation
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';

let NEXT_ID = 0;

@Component({
  selector: 'txb-checkbox',
  standalone: true,
  imports: [CommonModule, FormsModule, CheckboxModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TxbCheckboxComponent), multi: true }
  ],
  host: { class: 'block w-full' },
  template: `
    <div class="flex items-start gap-2 w-full">
      <p-checkbox
        [binary]="true"
        [inputId]="id"
        [disabled]="disabled"
        [ngModel]="_value"
        (ngModelChange)="onInternalChange($event)"
        (onBlur)="markTouched()"
        class="rounded border border-neutral-600"
      ></p-checkbox>

      <label [for]="id"
             class="flex-1 text-xs text-text-primary leading-normal cursor-pointer">
        <ng-content></ng-content>
      </label>
    </div>
  `
})
export class TxbCheckboxComponent implements ControlValueAccessor {
  @Input() id = `txb-checkbox-${++NEXT_ID}`;
  disabled = false;
  _value = false;

  private onChange: (v: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(v: boolean | null): void { this._value = !!v; }
  registerOnChange(fn: (v: boolean) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }

  onInternalChange(v: boolean) { this._value = v; this.onChange(v); }
  markTouched() { this.onTouched(); }
}


