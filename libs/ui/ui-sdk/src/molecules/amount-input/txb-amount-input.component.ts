import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
    selector: 'txb-amount-input',
    standalone: true,
    imports: [CommonModule,InputNumberModule],
    encapsulation: ViewEncapsulation.None,
    template: ` 
        <label class="block mb-2" for="currency-us">Amount</label>
        <p-input-number inputId="currency-us" mode="currency" currency="USD" locale="en-US" />
    `
})
export class TxbAmountInputComponent {}
