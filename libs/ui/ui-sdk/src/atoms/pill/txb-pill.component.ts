import { Component, Input, Output, EventEmitter, HostBinding } from '@angular/core';

@Component({
  selector: 'txb-pill',
  standalone: true,
  template: `
    <button type="button"
      class="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium transition
             border-gray-200 bg-surface-0 text-text-primary
             data-[active=true]:bg-brand-50 data-[active=true]:text-brand-700 data-[active=true]:border-brand-200"
      [attr.data-active]="active"
      (click)="toggled.emit()">
      <ng-content></ng-content>
    </button>
  `
})
export class TxbPillComponent {
  @Input() active = false;
  @Output() toggled = new EventEmitter<void>();
}

