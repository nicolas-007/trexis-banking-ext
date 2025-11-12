import { Routes } from '@angular/router';
import { StsConfigLoader, StsConfigStaticLoader } from 'angular-auth-oidc-client';
import { WorkspaceSwitchPageComponent } from './pages/workspace-switch.page';

export const routes: Routes = [
  {
    path: '',
    providers: [],
    children: [
      { path: '', component: WorkspaceSwitchPageComponent },
    ],
  },
];
