import { Route } from '@angular/router';
import { loginSecurityUiRoutes } from '@trexis/ui-login-security';

export const routes: Route[] = [
  {
    path: '',
    children: loginSecurityUiRoutes,
  },
];


