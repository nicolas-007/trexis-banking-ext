import { Component, Input } from '@angular/core';

@Component({
  selector: 'txb-section-header',
  standalone: true,
  host: { 'class': 'flex items-center justify-between' },
  template: `
    <h2 class="text-lg font-semibold text-text-primary">{{ title }}</h2>
    <div class="flex items-center gap-2">
      <ng-content></ng-content>
    </div>
  `
})
export class TxbSectionHeaderComponent {
  @Input() title = '';
}

