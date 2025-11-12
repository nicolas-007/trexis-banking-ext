import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
} from '@angular/core';
import { Step, StepList, Stepper } from 'primeng/stepper';

@Component({
  selector: 'txb-horizontal-stepper',
  standalone: true,
  imports: [CommonModule, Stepper, StepList, Step],
  encapsulation: ViewEncapsulation.None,
  styles: [
    `
      /* Target the list item that PrimeNG renders for each step */
      .p-stepper-item.txb-step-disabled {
        pointer-events: none;
        opacity: 0.5;
      }

      .p-step-header {
        flex-direction: column;
      }
    `,
  ],
  template: `
    <p-stepper
      [value]="activeStep"
      (valueChange)="stepChanged.emit($event)"
      class="w-full"
    >
      <p-step-list>
        <p-step [value]="1" [class.txb-step-disabled]="1 > highestStepReached"
          >To</p-step
        >
        <p-step [value]="2" [class.txb-step-disabled]="2 > highestStepReached"
          >From</p-step
        >
        <p-step [value]="3" [class.txb-step-disabled]="3 > highestStepReached"
          >Amount</p-step
        >
        <p-step [value]="4" [class.txb-step-disabled]="4 > highestStepReached"
          >Date</p-step
        >
      </p-step-list>
    </p-stepper>
  `,
})
export class TxbHorizontalStepperComponent {
  @Input() activeStep = 1;
  @Input() highestStepReached = 1;
  @Output() stepChanged = new EventEmitter<number>();
}
