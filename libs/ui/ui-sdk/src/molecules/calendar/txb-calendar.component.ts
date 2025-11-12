import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  forwardRef,
  Input
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'txb-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePickerModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TxbCalendarComponent), multi: true }
  ],
  host: { class: 'block w-full' },
  template: `
    <div class="flex flex-col gap-4 w-full">
      <p-datepicker
        [inline]="true"
        [touchUI]="false"
        [showIcon]="false"
        [disabled]="disabled"
        [firstDayOfWeek]="firstDayOfWeek"
        [minDate]="minDate"
        [disabledDates]="disabledDates"
        [disabledDays]="disabledDays"
        [ngModel]="_value"
        (ngModelChange)="onInternalChange($event)"
        (onSelect)="markTouched()"
        class="w-full bg-transparent outline-none text-base text-text-primary "
      ></p-datepicker>

      <div class="text-sm text-text-secondary">
        Selected: {{ _value || valueFallback | date:'EEEE, MMMM d, y' }}
      </div>
    </div>
  `
})
export class TxbCalendarComponent implements ControlValueAccessor {
  @Input() firstDayOfWeek: 0 | 1 = 0;
  @Input() minDate: Date | null = null;
  @Input() disabledDates: Date[] = [];
  @Input() disabledDays: number[] = [];

  _value: Date | null = null;
  disabled = false;
  valueFallback = new Date();

  private onChange: (v: Date | null) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(val: Date | string | null): void {
    if (val instanceof Date) this._value = val;
    else if (typeof val === 'string') {
      const d = new Date(val);
      this._value = isNaN(d.getTime()) ? null : d;
    } else {
      this._value = null;
    }
  }

  registerOnChange(fn: (v: Date | null) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }

  onInternalChange(d: Date | null) {
    this._value = d;
    this.onChange(this._value);
  }

  markTouched() {
    this.onTouched();
  }
}


