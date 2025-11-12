import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'txb-company-pill',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <p-button
      [label]="label"
      icon="pi pi-chevron-down"
      styleClass="company-pill"
      [ariaLabel]="ariaLabel || label || 'Company selector'"
      [attr.aria-expanded]="open"
      aria-haspopup="true"
      (click)="toggle()"
    />
  `
})
export class TxbCompanyPillComponent {
  /** Visible label in the pill. */
  @Input() label = '';

  /** Controls caret rotation & aria-expanded. */
  @Input() open = false;

  /** Optional accessible label override. */
  @Input() ariaLabel?: string;

  /** Emits after click/keyboard toggle. */
  @Output() openChange = new EventEmitter<boolean>();
  @Output() clicked = new EventEmitter<void>();

  toggle(): void {
    this.open = !this.open;
    this.openChange.emit(this.open);
    this.clicked.emit();
  }
}
