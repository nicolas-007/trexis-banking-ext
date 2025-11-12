import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy, Component, EventEmitter, forwardRef, Input, OnChanges,
  OnInit, Output, SimpleChanges, ViewEncapsulation
} from '@angular/core';
import {
  ControlValueAccessor, FormControl, FormGroup, FormsModule, NG_VALUE_ACCESSOR,
  ReactiveFormsModule
} from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { UpdatedCurrencyList, TxbCurrencyOption } from './currencies-list';

let NEXT_ID = 0;

@Component({
  selector: 'txb-currency-input',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, DropdownModule, InputNumberModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TxbCurrencyInputComponent), multi: true }
  ],
  host: { class: 'block' },
  template: `
<form [formGroup]="currentForm">
  <div
    [class]="currencyWrapperClasses"
    [ngClass]="{
      'currency-form-error': showError,
      'form-control-disabled': isDisabled
    }"
  >
    <!-- Label -->
    <label [class]="currencyLabelClasses" [for]="inputIdValue">{{ labelText }}</label>

    <!-- Input group -->
    <div [class]="currencyContainerClasses + ' flex items-stretch gap-0 rounded border border-gray-300 overflow-hidden'">
      <!-- Currency dropdown (hidden if showCurrencySelector is false) -->
      <div *ngIf="showCurrencySelector" [class]="currencyDropdownContainerClasses" class="bg-gray-50">
        <ng-container *ngIf="currenciesAvailable.length > 1">
          <p-dropdown
            [class]="currencyDropdownClasses"
            [(ngModel)]="selectedCurrency"
            [ngModelOptions]="{ standalone: true }"
            [options]="currenciesAvailable"
            [optionLabel]="currencyOptionSelector"
            [placeholder]="currencyPlaceholder"
            [disabled]="isDisabled"
            (onChange)="currencySelected($event)"
            styleClass="min-w-[8.5rem]"
          ></p-dropdown>
        </ng-container>
        <ng-container *ngIf="currenciesAvailable.length === 1">
          <div class="px-3 h-full grid place-items-center text-sm text-gray-600">
            {{ currenciesAvailable[0][currencyOptionSelector] || currenciesAvailable[0].codeWithSymbol }}
          </div>
        </ng-container>
      </div>

      <!-- PrimeNG InputNumber (default path) -->
      <p-inputNumber
        *ngIf="defaultTransfersInput; else customTransfersInput"
        [formControl]="control"
        [inputId]="inputIdValue"
        [mode]="inputMode"
        [minFractionDigits]="minFractionalDigits"
        [maxFractionDigits]="maxFractionalDigits"
        [allowEmpty]="allowEmptyValue"
        [locale]="locale"
        [prefix]="prefixValue"
        [currency]="selectedCurrency?.code"
        [suffix]="suffixValue"
        [disabled]="isDisabled"
        [step]="incrementor"
        [placeholder]="'$0.00'"
        [autocomplete]="'off'"
        inputStyleClass="!text-right !w-full !py-3 !px-3 outline-none"
        styleClass="flex-1"
        (onInput)="currencyInputTrigger($event)"
        (onBlur)="onBlurNumber()"
        class="w-full outline-none text-base text-text-primary placeholder:text-text-secondary"
      ></p-inputNumber>

      <!-- Fallback: custom text input -->
      <ng-template #customTransfersInput>
        <input
          [id]="inputIdValue"
          type="text"
          class="w-full px-3.5 py-3 rounded border border-gray-300 outline-none text-base text-text-primary placeholder:text-text-secondary"
          [disabled]="isDisabled"
          [placeholder]="prefixValue + '0.00'"
          [value]="displayRaw"
          autocomplete="off"
          (focus)="onRawFocus($event)"
          (blur)="onRawBlur($event)"
          (input)="onRawInputEvent($event)"
        />
      </ng-template>
    </div>

    <!-- Validation message -->
    <!-- <p class="mt-1 mb-2 custom-form-error-wrapper" *ngIf="showError">
      <ng-container *ngIf="control.errors?.['required']; else customErrors">
        <span class="custom-form-error-text">{{ fieldRequiredText }}</span>
      </ng-container>
      <ng-template #customErrors>
        <span class="custom-form-error-text">{{ control.errors?.['message'] }}</span>
      </ng-template>
    </p> -->
  </div>
</form>
  `
})
export class TxbCurrencyInputComponent implements ControlValueAccessor, OnInit, OnChanges {
  /** ----- Inputs (public API) ----- */
  @Input() isDisabled = false;
  @Input() defaultTransfersInput = true;

  @Input() currenciesAvailable: TxbCurrencyOption[] = UpdatedCurrencyList;
  @Input() selectedCurrency: TxbCurrencyOption | null = null;

  @Input() minFractionalDigits = 2;
  @Input() maxFractionalDigits = 2;
  @Input() inputMode: 'decimal' | 'currency' = 'decimal';

  @Input() customId: 'minmax' | 'minmaxfraction' | 'integeronly' | string = 'minmaxfraction';
  @Input() prefixValue: string = '$';
  @Input() suffixValue = '';
  @Input() locale = 'en-US';
  @Input() labelText = 'Amount';
  @Input() currencyPlaceholder = 'Select';
  @Input() currencyOptionSelector: keyof TxbCurrencyOption | 'codeWithSymbol' = 'codeWithSymbol';
  @Input() isFormSubmitted = false;
  @Input() incrementor = 1;
  @Input() fieldRequiredText = 'This field is required!';
  @Input() currencyWrapperClasses = 'flex-auto';
  @Input() currencyLabelClasses = 'block text-sm text-text-primary mb-1';
  @Input() currencyContainerClasses = 'p-inputgroup custom-p-inputgroup';
  @Input() currencyDropdownContainerClasses = 'p-inputgroup-addon';
  @Input() currencyDropdownClasses = 'currency-dropdown';
  @Input() allowEmptyValue = true;
  @Input() showCurrencySelector = false; // Hide currency selector by default (USD assumed)

  /** Optional external form wiring — if not provided, a local FormGroup is used */
  @Input() customFormGroup?: FormGroup;
  @Input() customFormControl?: FormControl<number | null>;

  /** ----- Outputs ----- */
  @Output() onInputChange = new EventEmitter<any>();
  @Output() onCurrencyChange = new EventEmitter<TxbCurrencyOption>();

  /** ----- Internal form / control ----- */
  inputIdValue = `txb-currency-input-${++NEXT_ID}`;
  private innerGroup = new FormGroup({ amount: new FormControl<number | null>(null) });
  get currentForm(): FormGroup { return this.customFormGroup ?? this.innerGroup; }
  get control(): FormControl<number | null> {
    return (this.customFormControl ?? (this.innerGroup.get('amount') as FormControl<number | null>));
  }

  /** Raw input rendering (custom mode only) */
  displayRaw = '';

  /** CVA wiring */
  private cvaOnChange: (val: number | null) => void = () => {};
  private cvaOnTouched: () => void = () => {};

  get showError(): boolean {
    return !!this.control && this.isFormSubmitted && !!this.control.errors;
  }

  ngOnInit(): void {
    // Ensure we have a selected currency & prefix
    if (!this.selectedCurrency) {
      const usd = (this.currenciesAvailable || UpdatedCurrencyList).find(c => c.code === 'USD') || UpdatedCurrencyList[0];
      this.selectedCurrency = usd;
    }
    this.prefixValue = this.selectedCurrency?.symbol || this.prefixValue;

    // Update inputId from customId if provided
    if (typeof this.customId === 'string') {
      this.inputIdValue = this.customId;
    }

    // Reflect control value into raw display (fallback path)
    this.syncRawFromControl(this.control.value);

    // When host uses CVA API (formControlName on <txb-currency-input>):
    this.control.valueChanges.subscribe(v => {
      this.cvaOnChange(v);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('selectedCurrency' in changes && this.selectedCurrency) {
      this.prefixValue = this.selectedCurrency.symbol || this.prefixValue;
    }
  }

  /** ===========================
   *  Currency dropdown
   *  =========================== */
  currencySelected(_: any) {
    this.prefixValue = this.selectedCurrency?.symbol || this.prefixValue;
    this.onCurrencyChange.emit(this.selectedCurrency!);
  }

  /** ===========================
   *  PrimeNG InputNumber handlers
   *  =========================== */
  currencyInputTrigger(event: any) {
    // PrimeNG emits { value: number | null, ... }
    this.onInputChange.emit(event);
    // Raw mirror for fallback's display
    this.syncRawFromControl(this.control.value);
  }

  onBlurNumber() {
    this.cvaOnTouched();
    // ensure two decimals are visible (InputNumber already respects min/max fraction digits)
    this.syncRawFromControl(this.control.value);
  }

  /** ===========================
   *  Fallback "custom text input"
   *  =========================== */
  onRawFocus(ev: FocusEvent) {
    // Show editable, un-prefixed number
    const n = this.control.value;
    const el = ev.target as HTMLInputElement;
    el.value = this.toEditable(n);
  }

  onRawInputEvent(ev: Event) {
    const val = (ev.target as HTMLInputElement).value;
    const n = this.parseNumber(val);
    this.control.setValue(n, { emitEvent: true });
    this.onInputChange.emit({ value: n });
  }

  onRawBlur(ev: FocusEvent) {
    this.cvaOnTouched();
    // Format back with prefix + 2 decimals into the input's visible value
    const el = ev.target as HTMLInputElement;
    const n = this.control.value;
    el.value = this.toDisplay(n);
    this.displayRaw = el.value;
  }

  /** ===========================
   *  CVA (ControlValueAccessor)
   *  =========================== */
  writeValue(obj: number | null): void {
    this.control.setValue(obj, { emitEvent: false });
    this.syncRawFromControl(obj);
  }
  registerOnChange(fn: (val: number | null) => void): void { this.cvaOnChange = fn; }
  registerOnTouched(fn: () => void): void { this.cvaOnTouched = fn; }
  setDisabledState(isDisabled: boolean): void { 
    this.isDisabled = isDisabled; 
    isDisabled ? this.control.disable({ emitEvent: false }) : this.control.enable({ emitEvent: false }); 
  }

  /** ===========================
   *  Helpers (format/sanitize)
   *  =========================== */
  private syncRawFromControl(n: number | null) {
    this.displayRaw = this.toDisplay(n);
  }

  /** Format for *display* (prefix + 2 decimals) */
  private toDisplay(n: number | null): string {
    if (n == null || Number.isNaN(n)) return '';
    try {
      return `${this.prefixValue}${new Intl.NumberFormat(this.locale, {
        minimumFractionDigits: this.minFractionalDigits,
        maximumFractionDigits: this.maxFractionalDigits,
        useGrouping: true
      }).format(n)}`;
    } catch {
      return `${this.prefixValue}${(Math.round((n + Number.EPSILON) * 100) / 100).toFixed(2)}`;
    }
  }

  /** Format for *editing* (no prefix, plain number string) */
  private toEditable(n: number | null): string {
    if (n == null || Number.isNaN(n)) return '';
    return String(n);
  }

  /** Parse user-typed string → number (keeping sign + decimal) */
  private parseNumber(raw: string): number | null {
    if (!raw) return null;
    let s = raw.replace(/[^\d.,\-]/g, '');
    const hasDot = s.includes('.');
    const hasComma = s.includes(',');
    if (hasComma && hasDot) s = s.replace(/,/g, '');
    else if (hasComma && !hasDot) s = s.replace(',', '.');

    // collapse extra dots
    const parts = s.split('.');
    if (parts.length > 2) s = parts.shift()! + '.' + parts.join('');

    const n = Number(s);
    if (!isFinite(n)) return null;
    // round to maxFractionDigits to be consistent with display
    return Number(n.toFixed(this.maxFractionalDigits));
  }
}

