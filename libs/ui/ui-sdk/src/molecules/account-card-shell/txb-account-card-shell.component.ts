import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';

@Component({
  selector: 'txb-account-card-shell',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  template: `<article class="flex w-full items-start bg-white" role="region">
    <div class="self-stretch w-1 bg-card-rail rounded-l"></div>
    <div class="w-full px-3.5 py-2.5 rounded-r-xl shadow-sm">
      <ng-content />
    </div>
  </article>`
})
export class TxbAccountCardShellComponent {}
