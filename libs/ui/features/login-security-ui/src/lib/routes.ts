import { Route } from '@angular/router';
import { LoginPageComponent } from './pages/login/login.page.component';
import { SelectMfaMethodPageComponent } from './pages/select-mfa-method/select-mfa-method.page.component';
import { EnterMfaCodePageComponent } from './pages/enter-mfa-code/enter-mfa-code.page.component';
import { ForgotCredentialsPageComponent } from './pages/forgot-credentials/forgot-credentials.page.component';
import { RetrieveUsernamePageComponent } from './pages/retrieve-username/retrieve-username.page.component';
import { ForgotPasswordPageComponent } from './pages/forgot-password/forgot-password.page.component';
import { RegisterUserPageComponent } from './pages/register-user/register-user.page.component';

export const loginSecurityUiRoutes: Route[] = [
  { path: '', component: LoginPageComponent },
  { path: 'login', component: LoginPageComponent },
  { path: 'select-mfa-method', component: SelectMfaMethodPageComponent },
  { path: 'enter-mfa-code', component: EnterMfaCodePageComponent },
  { path: 'forgot-credentials', component: ForgotCredentialsPageComponent },
  { path: 'retrieve-username', component: RetrieveUsernamePageComponent },
  { path: 'forgot-password', component: ForgotPasswordPageComponent },
  { path: 'register-user', component: RegisterUserPageComponent },
];
