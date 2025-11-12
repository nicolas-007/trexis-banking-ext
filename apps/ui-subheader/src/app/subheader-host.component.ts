import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TxbSubheaderHostComponent } from '@trexis/ui-features-sub-header-ui';

@Component({
  selector: 'ui-subheader-host',
  standalone: true,
  imports: [CommonModule, TxbSubheaderHostComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <txb-subheader-host></txb-subheader-host>

  `
})
export class SubheaderHostComponent {
  constructor() {
  }
}



