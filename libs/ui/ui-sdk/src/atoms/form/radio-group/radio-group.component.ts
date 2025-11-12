import { Component, ViewEncapsulation, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RadioButtonModule } from 'primeng/radiobutton';
import { FormsModule } from '@angular/forms';

export interface RadioOption {
  label: string;
  value: any;
  disabled?: boolean;
}

@Component({
  selector: 'txb-radio-group',
  imports: [CommonModule, RadioButtonModule, FormsModule],
  template: `
    <div class="radio-group space-y-4">
      @for (option of options(); track option.value) {
        <div class="radio-option flex items-center">
          <p-radioButton 
            [name]="name()" 
            [value]="option.value" 
            [ngModel]="selectedValue"
            [disabled]="option.disabled || false"
            (ngModelChange)="onSelectionChange($event)"
            [inputId]="name() + '_' + option.value">
          </p-radioButton>
          <label [for]="name() + '_' + option.value" class="radio-label ml-3 text-text-inverse">
            {{ option.label }}
          </label>
        </div>
      }
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
})
export class RadioGroupComponent {
  options = input<RadioOption[]>([
    { label: 'SMS', value: 'sms', disabled: false },
    { label: 'Email', value: 'email', disabled: false },
    { label: 'Voice Call', value: 'voice', disabled: true }
  ]);
  selectedElement = input<any>();
  name = input<string>('radioGroup');
  
  selectionChange = output<any>();
  
  selectedValue: any = null;
  
  onSelectionChange(value: any) {
    this.selectedValue = value;
    this.selectionChange.emit(value);
  }
}
