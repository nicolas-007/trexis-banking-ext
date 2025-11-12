import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { StylesInjectorComponent } from '@trexis/ui-sdk';

@Component({
  imports: [RouterModule, StylesInjectorComponent],
  selector: 'app-root',
  template: `
    <trexis-ui-sdk-styles />
    <router-outlet />
  `,
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'accounts-transactions';
}
