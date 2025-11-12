import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';
import { RadioGroupComponent, RadioOption } from '../../atoms/form/radio-group/radio-group.component';

export interface TxbForgotCredentialsPayload {
  option: 'username' | 'password';
}

@Component({
  selector: 'txb-forgot-credentials-form',
  standalone: true,
  imports: [CommonModule, TxbButtonComponent, RadioGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <div class="flex flex-col justify-center px-6 py-12 lg:px-8">
      <div class="mb-8">
        <h1 class="text-xl font-medium text-text-inverse text-center">
          {{ title }}
        </h1>
      </div>
      
      <!-- Radio Button Options -->
      <div class="mb-8">
        <txb-radio-group 
          [options]="options" 
          name="forgot-option" 
          (selectionChange)="onSelectionChange($event)">
        </txb-radio-group>
      </div>

      <!-- Next Button -->
      <div class="mb-8 inline-grid w-full">
        <txb-button
          [label]="submitLabel"
          [type]="'submit'"
          [fluid]="true"
          [disabled]="disabled || !selectedOption"
          [loading]="loading"
          [useTailwindSkin]="true"
          (click)="submit()"
        ></txb-button>
      </div>

      <!-- Help Text at Bottom -->
      <div class="text-text-inverse" *ngIf="showHelpText">
        <p class="text-sm">
          {{ helpText }}
          <a 
            [href]="helpPhoneHref" 
            class="text-blue-600 hover:text-blue-700 font-medium"
            *ngIf="helpPhoneNumber">
            {{ helpPhoneNumber }}
          </a>
          {{ helpTextSuffix }}
        </p>
      </div>
    </div>
  `
})
export class TxbForgotCredentialsFormComponent {
  /** State */
  @Input() disabled = false;
  @Input() loading = false;

  /** UX bits */
  @Input() title = 'Did you forget your username or password?';
  @Input() submitLabel = 'Next';
  @Input() showHelpText = true;
  @Input() helpText = 'Did you forget both your username and password? Contact us at ';
  @Input() helpPhoneNumber = '(888) 555-5555';
  @Input() helpTextSuffix = ' for further assistance.';

  /** Options */
  @Input() options: RadioOption[] = [
    { label: 'Username', value: 'username' },
    { label: 'Password', value: 'password' }
  ];

  /** Outputs */
  @Output() submitCredentialsOption = new EventEmitter<TxbForgotCredentialsPayload>();

  /** Internal state */
  selectedOption: 'username' | 'password' | null = null;

  get helpPhoneHref(): string {
    return `tel:${this.helpPhoneNumber}`;
  }

  onSelectionChange(value: string) {
    this.selectedOption = value as 'username' | 'password';
  }

  submit() {
    if (this.disabled || this.loading || !this.selectedOption) return;
    
    this.submitCredentialsOption.emit({ option: this.selectedOption });
  }
}
