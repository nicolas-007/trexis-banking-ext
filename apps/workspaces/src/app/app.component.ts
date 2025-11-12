import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterModule],
  selector: 'txb-workspaces-app-root',
  template: `<router-outlet />`
})
export class AppComponent {
  title = 'workspaces';
}
