import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';
import { RadioGroupComponent, RadioOption } from '../../atoms/form/radio-group/radio-group.component';

export interface TxbSelectMfaMethodPayload {
  method: string;
}

@Component({
  selector: 'txb-select-mfa-method-form',
  standalone: true,
  imports: [CommonModule, TxbButtonComponent, RadioGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <div class="flex flex-col justify-center px-6 py-12 lg:px-8">
      
      <!-- Main Instructions -->
      <div class="mb-8 text-text-inverse">
        <p class="text-left mb-8">
          {{ primaryInstruction }}
        </p>
        <p>
          {{ secondaryInstruction }}
        </p>
      </div>

      <!-- Selection and Button -->
      <div class="space-y-6">
        
        <!-- MFA Method Selection -->
        <div class="mb-8">
          <txb-radio-group
            [options]="mfaOptions"
            name="mfa-method"
            (selectionChange)="onSelectionChange($event)">
          </txb-radio-group>
        </div>

        <!-- Send Code Button -->
        <div class="pt-4 inline-grid w-full">
          <txb-button 
            [label]="submitLabel" 
            [type]="'button'" 
            [fluid]="true" 
            [disabled]="disabled || !selectedMethod"
            [loading]="loading"
            [useTailwindSkin]="true"
            (click)="submit()">
          </txb-button>
        </div>

      </div>

    </div>
  `
})
export class TxbSelectMfaMethodFormComponent {
  /** State */
  @Input() disabled = false;
  @Input() loading = false;

  /** UX bits */
  @Input() primaryInstruction = 'To login, we must verify your identification through multi-factor authentication.';
  @Input() secondaryInstruction = 'Select how to send your verification code:';
  @Input() submitLabel = 'Send Code';

  /** Options */
  @Input() mfaOptions: RadioOption[] = [
    { label: 'Text to ***-***-1234', value: 'text' },
    { label: 'Voice to ***-***-1234', value: 'voice' }
  ];

  /** Outputs */
  @Output() submitMfaMethod = new EventEmitter<TxbSelectMfaMethodPayload>();

  /** Internal state */
  selectedMethod: string | null = null;

  onSelectionChange(value: string) {
    this.selectedMethod = value;
  }

  submit() {
    if (this.disabled || this.loading || !this.selectedMethod) return;
    console.log('MFA Form Submit - Selected Method:', this.selectedMethod);
    this.submitMfaMethod.emit({ method: this.selectedMethod });
  }
}
