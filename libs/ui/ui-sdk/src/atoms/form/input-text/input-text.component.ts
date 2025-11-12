import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { InputText } from "primeng/inputtext";

@Component({
    selector: 'txb-input-text',
    standalone: true,
    imports: [CommonModule, InputText],
    encapsulation: ViewEncapsulation.None,
    template: `<input type="text" pInputText fluid/>`
})
export class TxbInputTextComponent {}
