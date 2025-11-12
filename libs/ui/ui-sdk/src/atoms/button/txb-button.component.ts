import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation, ChangeDetectionStrategy, EventEmitter, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';

type ButtonSeverity = 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'help' | 'danger' | 'contrast' | null;
type ButtonSize = 'small' | 'large' | null;

@Component({
  selector: 'txb-button',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block' },
  template: `
    <p-button
      [label]="label"
      [icon]="icon"
      [iconPos]="iconPos"
      [disabled]="disabled"
      [loading]="loading"
      [link]="link"
      [outlined]="outlined"
      [text]="text"
      [severity]="severity || undefined"
      [size]="size || undefined"
      [badge]="badge || undefined"
      [badgeSeverity]="badgeSeverity || undefined"
      [routerLink]="routerLink || undefined"
      [link]="!!href"
      [target]="target || undefined"
      [styleClass]="computedStyleClass()"
      [fluid]="fluid"
      [type]="type"
      (onClick)="clicked.emit($event)"
    ></p-button>
  `
})
export class TxbButtonComponent {
  // Core
  @Input() label = 'Submit';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() fluid = true; // full width

  // PrimeNG visual variants
  @Input() link = false;
  @Input() outlined = false;
  @Input() text = false;
  @Input() severity: ButtonSeverity = null;
  @Input() size: ButtonSize = null;

  // Icon
  @Input() icon: string | undefined;
  @Input() iconPos: 'left' | 'right' | 'top' | 'bottom' = 'left';
  @Input() badge: string | undefined;
  @Input() badgeSeverity: ButtonSeverity = null;

  // Links / navigation
  @Input() routerLink: any[] | string | undefined;
  @Input() href: string | undefined; // when provided, render as link style; host should wrap in <a> if true navigation is required
  @Input() target: '_self' | '_blank' | '_parent' | '_top' | string | undefined;

  // Tailwind skin (off by default; rely on theme presets)
  @Input() useTailwindSkin = false;

  @Output() clicked = new EventEmitter<MouseEvent>();

  computedStyleClass(): string {
    if (!this.useTailwindSkin) return '';

    const base = 'rounded inline-flex justify-center items-center gap-2.5 font-bold';
    const normal = 'px-5 py-3.5 text-base';
    const large = 'px-10 py-3.5 text-lg';
    if (this.disabled) return `${base} ${large} bg-gray-300 text-gray-500 cursor-not-allowed`;
    if (this.outlined) {
      // Outline: normal size
      return `${base} ${normal} border border-accent-500 text-accent-500 hover:bg-accent-50`;
    }
    if (this.text || this.link) {
      return `${base} ${normal}`;
    }
    // Solid primary: large size
    return `${base} ${large} text-white bg-accent-500 hover:bg-accent-600`;
  }
}


