import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TxbFormFieldHintComponent } from '../../atoms/form-field-hint/txb-form-field-hint.component';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';
import { TxbPasswordFieldComponent } from '../password-field/txb-password-field.component';

export interface TxbLoginPayload {
  username: string;
  password: string;
}

@Component({
  selector: 'txb-login-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TxbFormFieldHintComponent, TxbPasswordFieldComponent, TxbButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-[330px]' },
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="flex flex-col items-start gap-6">
      <!-- Username -->
      <div class="flex flex-col w-full gap-2">
        <label class="inline-flex items-center gap-2.5">
          <span class="text-sm text-text-inverse">Username</span>
        </label>
        <txb-form-field-hint
          [type]="'text'"
          [placeholder]="'Enter Username'"
          [control]="form.controls.username"
          [ariaLabel]="'Username'"
          [groupLabel]="'Username'"
          [disabled]="disabled"
          [fixedWidth]="'100%'"
          (enter)="submit()"
        />
      </div>

      <!-- Password -->
      <div class="flex flex-col w-full gap-2">
        <label class="inline-flex items-center gap-2.5">
          <span class="text-sm text-text-inverse">Password</span>
        </label>
        <txb-password-field
          [control]="form.controls.password"
          [placeholder]="'Enter Password'"
          [disabled]="disabled"
          (enter)="submit()"
        ></txb-password-field>
      </div>

      <!-- Face ID (optional) -->
      <!-- <button
        *ngIf="showFaceId"
        type="button"
        class="flex items-center justify-end gap-2 w-full"
        (click)="faceIdClick.emit()"
      >
        <img class="w-5 h-5" [src]="faceIdIconSrc" alt="Face ID icon" />
        <span class="text-xs text-white/80">Face ID</span>
      </button> -->

      <!-- Submit -->
      <div class="w-full mt-2 inline-grid">
        <txb-button
          [label]="submitLabel"
          [type]="'submit'"
          [fluid]="true"
          [disabled]="disabled || form.invalid"
          [loading]="loading"
          [useTailwindSkin]="true"
        ></txb-button>
      </div>
    </form>

    <!-- Footer link (forgot) -->
    <button
      *ngIf="showForgot"
      type="button"
      class="inline-flex items-center gap-2.5 mt-6"
      (click)="forgotClick.emit()"
    >
      <span class="font-bold text-base text-text-inverse">Forgot username or password?</span>
    </button>
  `
})
export class TxbLoginFormComponent {
  /** State */
  @Input() disabled = false;
  @Input() loading = false;

  /** UX bits */
  @Input() submitLabel = 'Log In';
  @Input() showFaceId = true;
  @Input() showForgot = true;
  @Input() faceIdIconSrc = '/assets/trexis/icons/profile-avatar.svg';

  /** Outputs */
  @Output() submitLogin = new EventEmitter<TxbLoginPayload>();
  @Output() forgotClick = new EventEmitter<void>();
  @Output() faceIdClick = new EventEmitter<void>();

  /** Controls */
  form = new FormGroup({
    username: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })
  });

  submit() {
    if (this.disabled || this.loading) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { username, password } = this.form.getRawValue();
    this.submitLogin.emit({ username, password });
  }
}


