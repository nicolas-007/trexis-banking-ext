import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'txb-text-muted',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="font-extralight text-xs"><ng-content /></div>
  `
})
export class TxbTextMutedComponent {}
