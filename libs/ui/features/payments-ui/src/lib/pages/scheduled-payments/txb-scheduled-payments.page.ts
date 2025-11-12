import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    standalone: true,
    selector: 'txb-scheduled-payments-page',
    imports: [CommonModule],
    encapsulation: ViewEncapsulation.None,
    template: `<div class="min-h-screen px-3 sm:px-4 md:px-6 lg:px-8 py-4 border-2 border-blue-500">scheduled payments template</div>`
})
export class TxbScheduledPaymentsPageComponent {}


