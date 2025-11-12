import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TxbSubheaderHostComponent } from '@trexis/ui-features-sub-header-ui';


@Component({
  imports: [TxbSubheaderHostComponent],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'ui-subheader';
}
