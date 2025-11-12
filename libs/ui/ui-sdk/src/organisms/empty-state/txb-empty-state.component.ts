import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';

@Component({
    selector: 'txb-empty-state',
    standalone: true,
    imports: [CommonModule],
    encapsulation: ViewEncapsulation.None,
    template: `
        <div>empty state</div>
    `
})
export class TxbEmptyStateComponent {}
