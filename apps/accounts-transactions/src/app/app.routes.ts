import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  // When running the remote alone, show the exposed entry
  {
    path: '',
    loadChildren: () =>
      import('./remote-entry/entry.routes').then(m => m.routes)
  }
];
