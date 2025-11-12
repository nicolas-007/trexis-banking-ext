import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TxbFormFieldHintComponent } from '../../atoms/form-field-hint/txb-form-field-hint.component';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';
import { TxbPasswordFieldComponent } from '../password-field/txb-password-field.component';

export interface TxbRetrieveUsernamePayload {
  email: string;
  phone_number: string;
  password: string;
}

@Component({
  selector: 'txb-retrieve-username-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TxbFormFieldHintComponent, TxbPasswordFieldComponent, TxbButtonComponent],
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

        <!-- Email Address Field -->
        <div class="flex flex-col w-full gap-2">
          <label class="inline-flex items-center gap-2.5">
            <span class="text-sm text-text-inverse">{{ emailLabel }}</span>
          </label>
          <txb-form-field-hint 
            [type]="'text'" 
            [placeholder]="emailPlaceholder" 
            [control]="form.controls.email"
            [ariaLabel]="emailLabel" 
            [groupLabel]="emailLabel" 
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

        <!-- Password Field -->
        <div class="flex flex-col w-full gap-2">
          <label class="inline-flex items-center gap-2.5">
            <span class="text-sm text-text-inverse">{{ passwordLabel }}</span>
          </label>
          <txb-password-field 
            [control]="form.controls.password" 
            [placeholder]="passwordPlaceholder"
            [disabled]="disabled"
            (enter)="submit()">
          </txb-password-field>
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
export class TxbRetrieveUsernameFormComponent {
  /** State */
  @Input() disabled = false;
  @Input() loading = false;

  /** UX bits */
  @Input() instructionText = 'Please enter your email, phone number, and password to retrieve your username.';
  @Input() submitLabel = 'Submit';
  @Input() emailLabel = 'Email Address';
  @Input() emailPlaceholder = 'Email Address';
  @Input() phoneLabel = 'Phone Number';
  @Input() phonePlaceholder = 'Phone Number';
  @Input() passwordLabel = 'Password';
  @Input() passwordPlaceholder = 'Enter Password';

  /** Outputs */
  @Output() submitRetrieveUsername = new EventEmitter<TxbRetrieveUsernamePayload>();

  /** Controls */
  form = new FormGroup({
    email: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone_number: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })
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
    const { email, phone_number, password } = this.form.getRawValue();
    this.submitRetrieveUsername.emit({ email, phone_number, password });
  }
}
