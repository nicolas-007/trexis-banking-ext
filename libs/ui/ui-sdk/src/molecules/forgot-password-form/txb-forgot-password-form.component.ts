import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TxbFormFieldHintComponent } from '../../atoms/form-field-hint/txb-form-field-hint.component';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';

export interface TxbForgotPasswordPayload {
  username: string;
  phone_number: string;
}

@Component({
  selector: 'txb-forgot-password-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TxbFormFieldHintComponent, TxbButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <div class="flex flex-col justify-center px-6 py-12 lg:px-8">

      <!-- Main Instructions -->
      <div class="mb-8">
        <p class="text-text-inverse">
          {{ instructionText }}
        </p>
      </div>

      <!-- Form -->
      <form [formGroup]="form" (ngSubmit)="submit($event)" class="flex flex-col items-start gap-6">

        <!-- Username Field -->
        <div class="flex flex-col w-full gap-2">
          <label class="inline-flex items-center gap-2.5">
            <span class="text-sm text-text-inverse">{{ usernameLabel }}</span>
          </label>
          <txb-form-field-hint 
            [type]="'text'" 
            [placeholder]="usernamePlaceholder" 
            [control]="form.controls.username"
            [ariaLabel]="usernameLabel" 
            [groupLabel]="usernameLabel" 
            [disabled]="disabled"
            [fixedWidth]="'100%'" 
            (enter)="submit()" />
        </div>

        <!-- Phone Number Field -->
        <div class="flex flex-col w-full gap-2">
          <label class="inline-flex items-center gap-2.5">
            <span class="text-sm text-text-inverse">{{ phoneLabel }}</span>
          </label>
          <txb-form-field-hint 
            [type]="'text'" 
            [placeholder]="phonePlaceholder" 
            [control]="form.controls.phone_number"
            [ariaLabel]="phoneLabel" 
            [groupLabel]="phoneLabel" 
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
export class TxbForgotPasswordFormComponent {
  /** State */
  @Input() disabled = false;
  @Input() loading = false;

  /** UX bits */
  @Input() instructionText = 'Please enter your username and phone number. We will then email you a link to reset your password.';
  @Input() submitLabel = 'Submit';
  @Input() usernameLabel = 'Username';
  @Input() usernamePlaceholder = 'Username';
  @Input() phoneLabel = 'Phone Number';
  @Input() phonePlaceholder = 'Phone Number';

  /** Outputs */
  @Output() submitForgotPassword = new EventEmitter<TxbForgotPasswordPayload>();

  /** Controls */
  form = new FormGroup({
    username: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    phone_number: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })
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
    const { username, phone_number } = this.form.getRawValue();
    this.submitForgotPassword.emit({ username, phone_number });
  }
}
