import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  forwardRef,
  HostBinding,
  Input,
  Output,
  ViewEncapsulation
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

let NEXT_ID = 0;

@Component({
  selector: 'txb-form-field-w-label',
  standalone: true,
  imports: [CommonModule, InputTextModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TxbFormFieldWLabelComponent), multi: true }
  ],
  host: { class: 'block' },
  template: `
    <div class="flex flex-col gap-2">
      <label [for]="inputId" class="inline-flex items-center gap-2.5">
        <span class="text-sm text-text-primary">{{ label }}</span>
      </label>

      <div class="relative">
        <input
          pInputText
          [id]="inputId"
          [type]="type"
          [value]="_value"
          [attr.placeholder]="placeholder || null"
          [disabled]="disabled"
          [attr.inputmode]="asCurrency ? 'decimal' : null"
          autocomplete="off"
          (input)="onInput($event)"
          (blur)="onBlur()"
          (focus)="onFocus()"
          [class.p-invalid]="invalid"
          [attr.aria-invalid]="invalid || null"
          [attr.aria-describedby]="invalid && errorId ? errorId : null"
          class="w-full px-3.5 py-3 rounded border border-gray-300 outline-none text-base text-text-primary placeholder:text-text-secondary"
        />

        <!-- <button
          type="button"
          class="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 grid place-items-center rounded hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500 disabled:opacity-50"
          (click)="clear()"
          [disabled]="disabled || !_value"
          [attr.aria-label]="clearAriaLabel"
        >
          <i class="pi pi-times-circle text-text-secondary text-base" aria-hidden="true"></i>
        </button> -->
      </div>

      <p *ngIf="invalid && errorText" class="text-sm text-error-600" [id]="errorId">
        {{ errorText }}
      </p>
    </div>
  `
})
export class TxbFormFieldWLabelComponent implements ControlValueAccessor {
  @Input() label = 'Amount';
  @Input() type: 'text' | 'search' | 'email' | 'tel' | 'password' = 'text';
  @Input() placeholder = '';
  @Input() invalid = false;
  @Input() errorText: string | null = null;
  @Input() inputId = `txb-field-w-label-${++NEXT_ID}`;
  @Input() clearAriaLabel = 'Clear value';

  // Currency behavior
  @Input() asCurrency = false;
  @Input() currency: string = 'USD';
  @Input() locale: string = 'en-US';
  @Input() showCurrencySymbol = false;
  @Input() useGrouping = true;
  @Input() minFractionDigits = 2;
  @Input() maxFractionDigits = 2;
  @Input() allowNegative = false;

  @Output() cleared = new EventEmitter<void>();

  _value = '';
  disabled = false;

  @HostBinding('class.opacity-60') get dim() { return this.disabled; }

  get errorId(): string | null {
    return this.errorText ? `${this.inputId}-error` : null;
  }

  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(val: string | null): void {
    this._value = val ?? '';
    if (this.asCurrency && this._value) {
      const formatted = this.formatCurrencyFromString(this._value);
      if (formatted) this._value = formatted;
    }
  }
  registerOnChange(fn: (v: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }

  onInput(event: Event) {
    const el = event.target as HTMLInputElement;
    let next = el.value;
    if (this.asCurrency) next = this.sanitizeForCurrency(next);
    this._value = next;
    this.onChange(this._value);
  }
  onFocus() {
    if (!this.asCurrency || !this._value) return;
    const raw = this.toRawEditable(this._value);
    if (raw !== null) this._value = raw;
  }
  onBlur() {
    this.onTouched();
    if (!this.asCurrency) return;
    const formatted = this.formatCurrencyFromString(this._value);
    if (formatted !== null) {
      this._value = formatted;
      this.onChange(this._value);
    } else {
      this._value = '';
      this.onChange(this._value);
    }
  }
  clear() {
    if (this.disabled) return;
    this._value = '';
    this.onChange(this._value);
    this.onTouched();
    this.cleared.emit();
  }

  // Helpers for currency behavior
  private sanitizeForCurrency(raw: string): string {
    if (!raw) return '';
    let s = raw.replace(/[^\d.,\-]/g, '');
    if (this.allowNegative) {
      s = s.replace(/(?!^)-/g, '');
      if (s.lastIndexOf('-') > 0) s = '-' + s.replace(/-/g, '');
    } else {
      s = s.replace(/-/g, '');
    }
    const hasDot = s.includes('.');
    const hasComma = s.includes(',');
    if (hasComma && hasDot) s = s.replace(/,/g, '');
    else if (hasComma && !hasDot) s = s.replace(',', '.');
    const parts = s.split('.');
    if (parts.length > 2) s = parts.shift()! + '.' + parts.join('');
    if (s.includes('.')) {
      const [int, dec] = s.split('.');
      s = `${int}.${(dec || '').slice(0, this.maxFractionDigits)}`;
    }
    return s;
  }

  private formatCurrencyFromString(raw: string): string | null {
    const n = this.parseNumber(raw);
    if (n === null) return null;
    const opts: Intl.NumberFormatOptions = {
      minimumFractionDigits: this.minFractionDigits,
      maximumFractionDigits: this.maxFractionDigits,
      useGrouping: this.useGrouping
    };
    if (this.showCurrencySymbol) { opts.style = 'currency'; opts.currency = this.currency; }
    else { opts.style = 'decimal'; }
    try { return new Intl.NumberFormat(this.locale, opts).format(n); }
    catch { return n.toFixed(this.maxFractionDigits); }
  }

  private toRawEditable(formatted: string): string | null {
    const n = this.parseNumber(formatted);
    if (n === null) return null;
    const fixed = n.toFixed(Math.min(this.maxFractionDigits, 20));
    return fixed.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '').replace(/\.0+?$/, '');
  }

  private parseNumber(raw: string): number | null {
    if (!raw) return null;
    let s = raw.replace(/[^\d.,\-]/g, '');
    if (this.allowNegative) {
      s = s.replace(/(?!^)-/g, '');
      if (s.lastIndexOf('-') > 0) s = '-' + s.replace(/-/g, '');
    } else {
      s = s.replace(/-/g, '');
    }
    const hasDot = s.includes('.');
    const hasComma = s.includes(',');
    if (hasComma && hasDot) s = s.replace(/,/g, '');
    else if (hasComma && !hasDot) s = s.replace(',', '.');
    const parts = s.split('.');
    if (parts.length > 2) s = parts.shift()! + '.' + parts.join('');
    if (s === '-' || s === '.' || s === '-.') return null;
    const n = Number(s);
    if (!isFinite(n)) return null;
    const rounded = Number(n.toFixed(this.maxFractionDigits));
    return isFinite(rounded) ? rounded : null;
  }
}


