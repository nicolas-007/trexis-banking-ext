import { Route } from '@angular/router';
import { StsConfigLoader, StsConfigStaticLoader } from 'angular-auth-oidc-client';
import { 
  LoginPageComponent, 
  SelectMfaMethodPageComponent, 
  EnterMfaCodePageComponent,
  ForgotCredentialsPageComponent,
  RetrieveUsernamePageComponent,
  ForgotPasswordPageComponent,
  RegisterUserPageComponent
} from '@trexis/ui-login-security';
import { AuthWrapperComponent } from '../components/auth-wrapper.component';

export const routes: Route[] = [
  {
    path: '',
    component: AuthWrapperComponent,
    children: [
      { path: 'login', component: LoginPageComponent, data: { title: 'Login', description: 'User login page.' } },
      { path: 'select-mfa-method', component: SelectMfaMethodPageComponent, data: { title: 'Select MFA Method', description: 'Choose multi-factor authentication method.' } },
      { path: 'enter-mfa-code', component: EnterMfaCodePageComponent, data: { title: 'Enter MFA Code', description: 'Enter multi-factor authentication code.' } },
      { path: 'forgot-credentials', component: ForgotCredentialsPageComponent, data: { title: 'Forgot Credentials', description: 'Forgot username or password.' } },
      { path: 'retrieve-username', component: RetrieveUsernamePageComponent, data: { title: 'Retrieve forgotten username.' } },
      { path: 'forgot-password', component: ForgotPasswordPageComponent, data: { title: 'Reset forgotten password.' } },
      { path: 'register-user', component: RegisterUserPageComponent, data: { title: 'Create new user account.' } },
      { path: '**', redirectTo: 'login' }
    ]
  },
];
