import { Routes } from '@angular/router';
import { UserProfileShellPage } from './pages/user-profile-shell/user-profile-shell.page';
import { UserProfileListPage } from './pages/user-profile-list/user-profile-list.page';

export const userProfileUiRoutes: Routes = [
  {
    path: '',
    component: UserProfileShellPage,
    children: [
      { path: '/profile-settings', component: UserProfileListPage },
      // default child
      { path: '', redirectTo: 'profile-settings', pathMatch: 'full' },
      { path: '**', redirectTo: '' }
    ]
  }
];