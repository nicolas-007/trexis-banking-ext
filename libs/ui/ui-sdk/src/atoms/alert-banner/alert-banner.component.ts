import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'ui-alert-banner',
  standalone: true,
  imports: [CommonModule, MessageModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <p-message
      [severity]="severity"
      [closable]="closable"
      [styleClass]="styleClass || ''"
      [text]="text"
      (onClose)="closed.emit()"
      role="alert"
      aria-live="polite"
      icon="pi pi-info-circle"
    />
  `,
  // Styles are provided by theme presets
})
export class AlertBannerComponent {
  /** Message text */
  @Input() text =
    'This is a sample 120 character body message bacon ipsum dolor amet pork belly t-bone tri-tip, chuck drumstick kevin land';
  /** PrimeNG severity */
  @Input() severity: 'info' | 'success' | 'warn' | 'error' = 'info';
  /** Additional classes for root (optional) */
  @Input() styleClass = 'h-full';
  /** Closable toggle */
  @Input() closable = true;
  @Output() closed = new EventEmitter<void>();
}
