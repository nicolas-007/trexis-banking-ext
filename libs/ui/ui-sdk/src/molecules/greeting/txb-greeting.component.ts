import { Component, Input } from '@angular/core';
import { TxbHeroHeaderComponent } from '../../organisms/hero/txb-hero-header.component';

/**
 * @deprecated Use TxbHeroHeaderComponent directly for more flexibility.
 * This wrapper exists for backward compatibility only.
 */
@Component({
  standalone: true,
  selector: 'txb-greeting',
  imports: [TxbHeroHeaderComponent],
  template: `
    <txb-hero-header
      variant="greeting"
      [headline]="'Good morning,'"
      [primary]="name"
      [subline]="lastLogin ? 'Last login: ' + lastLogin : ''"
      [containerClass]="containerClass"
      [rightImageSrc]="chartSrc"
      [rightImageVar]="'--ds-greeting-chart-url'">
    </txb-hero-header>
  `
})
export class TxbGreetingComponent {
  @Input() name = '';
  @Input() lastLogin = '';
  @Input() chartSrc?: string;
  @Input() containerClass = '';
}
