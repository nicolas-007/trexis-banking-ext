import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Component, EventEmitter, Input, Output, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'txb-form-field-hint',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <input
      pInputText
      [type]="type"
      [placeholder]="placeholder"
      [formControl]="control"
      [disabled]="disabled"
      [attr.aria-label]="ariaLabel || groupLabel || null"
      [attr.name]="name || null"
      [attr.autocomplete]="autocomplete || null"
      [style.width]="fixedWidth ?? null"
      (keydown.enter)="onEnter()"
      class="w-full px-3.5 py-3 rounded border border-gray-300 outline-none text-base text-text-primary placeholder:text-text-secondary"
    />
  `
})
export class TxbFormFieldHintComponent {
  @Input() fixedWidth: string | null = '100%';
  @Input() placeholder = '';
  @Input() type: 'text' | 'search' | 'email' | 'tel' | 'password' = 'text';

  @Input() control: FormControl<string | null> = new FormControl<string>('');

  @Input() ariaLabel = 'Form field with hint';
  @Input() groupLabel: string | null = null;
  @Input() name?: string;
  @Input() autocomplete?: string;
  @Input() disabled = false;

  @Output() enter = new EventEmitter<string>();

  onEnter() {
    const v = (this.control?.value ?? '') as string;
    this.enter.emit(v);
  }
}


