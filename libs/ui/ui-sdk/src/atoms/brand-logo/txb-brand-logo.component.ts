import { Component, Input } from '@angular/core';

@Component({
  selector: 'txb-brand-logo',
  standalone: true,
  template: `
    <span
      class="inline-block bg-no-repeat bg-left bg-contain"
      [style.backgroundImage]="'var(--ds-logo-header)'"
      [style.width]="w || 'var(--ds-logo-header-w)'"
      [style.height]="h || 'var(--ds-logo-header-h)'"
      role="img"
      [attr.aria-label]="alt">
    </span>
  `
})
export class BrandLogoComponent {
  @Input() alt = 'Brand';
  @Input() w?: string; // override width
  @Input() h?: string; // override height
}
