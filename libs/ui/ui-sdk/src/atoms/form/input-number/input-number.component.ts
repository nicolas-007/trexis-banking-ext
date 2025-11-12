import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';
import { InputNumber } from "primeng/inputnumber";

@Component({
    selector: 'txb-input-number',
    standalone: true,
    imports: [CommonModule, InputNumber],
    encapsulation: ViewEncapsulation.None,
    template: `<p-inputNumber inputId="currency-us" mode="currency" currency="USD" locale="en-US" />`
})
export class TxbInputNumberComponent {}
