import { CommonModule } from '@angular/common';
import {Component, EventEmitter, Output, ViewEncapsulation} from '@angular/core';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';

@Component({
    selector: 'txb-confirmation-summary',
    standalone: true,
    imports: [CommonModule, TxbButtonComponent],
    encapsulation: ViewEncapsulation.None,
    template: `
      <div class="fixed inset-0 z-50 flex flex-col items-center justify-center text-center p-8">
        <i class="pi pi-check-circle text-green-500 text-6xl mb-4"></i>
        <h2 class="text-2xl font-bold mb-2">Payment Sent!</h2>
        <p class="text-lg text-gray-600 mb-8">Your payment has been successfully scheduled.</p>
        <txb-button
          label="OK"
          (clicked)="onDone()"
          [useTailwindSkin]="true"
        ></txb-button>
      </div>
    `
})
export class TxbConfirmationSummaryComponent {
  @Output() doneClicked = new EventEmitter<void>();

  onDone(): void {
    this.doneClicked.emit();
  }
}
