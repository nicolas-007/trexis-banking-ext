import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TxbFormFieldHintComponent } from '../../atoms/form-field-hint/txb-form-field-hint.component';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';

export interface TxbEnterMfaCodePayload {
  code: string;
}

@Component({
  selector: 'txb-enter-mfa-code-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TxbFormFieldHintComponent, TxbButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <div class="flex flex-col justify-center px-6 py-12 lg:px-8">

      <!-- Main Instructions -->
      <div class="mb-8">
        <p class="text-text-inverse text-left mb-6">
          {{ instructionText }}
        </p>
      </div>

      <!-- Form -->
      <form [formGroup]="form" (ngSubmit)="submit($event)" class="flex flex-col items-start gap-6">

        <!-- Verification Code Field -->
        <div class="flex flex-col w-full gap-2">
          <label class="inline-flex items-center gap-2.5">
            <span class="text-sm text-text-inverse">{{ codeLabel }}</span>
          </label>
          <txb-form-field-hint 
            [type]="'text'" 
            [placeholder]="codePlaceholder" 
            [ariaLabel]="codeLabel"
            [control]="form.controls.code" 
            [groupLabel]="codeLabel" 
            [disabled]="disabled"
            [fixedWidth]="'100%'"
            (enter)="submit()" />
        </div>

        <!-- Submit Button -->
        <div class="pt-4 inline-grid w-full">
          <txb-button 
            [label]="submitLabel" 
            [type]="'submit'" 
            [fluid]="true" 
            [disabled]="disabled || form.invalid"
            [loading]="loading"
            [useTailwindSkin]="true">
          </txb-button>
        </div>

      </form>

    </div>
  `
})
export class TxbEnterMfaCodeFormComponent {
  /** State */
  @Input() disabled = false;
  @Input() loading = false;

  /** UX bits */
  @Input() instructionText = 'Please enter the verification code';
  @Input() submitLabel = 'Send Code';
  @Input() codeLabel = 'Verification Code';
  @Input() codePlaceholder = 'Verification Code';

  /** Outputs */
  @Output() submitMfaCode = new EventEmitter<TxbEnterMfaCodePayload>();

  /** Controls */
  form = new FormGroup({
    code: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })
  });

  submit(event?: Event) {
    if (event) {
      event.preventDefault();
    }
    if (this.disabled || this.loading) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { code } = this.form.getRawValue();
    this.submitMfaCode.emit({ code });
  }
}
