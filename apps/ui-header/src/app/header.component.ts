import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { HeaderUiComponent } from '@trexis/ui-features-header-ui';

@Component({
  selector: 'ui-header',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule, HeaderUiComponent],
  template: `<trexis-header-ui><trexis-header-ui/>`
})
export class HeaderComponent {}
