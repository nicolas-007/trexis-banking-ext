import { Routes } from '@angular/router';
import { UserProfileShellPage, UserProfileListPage, UserProfileDetailsPage } from '../../ui-alias';

export const routes: Routes = [
    { 
        path: '', 
        component: UserProfileShellPage,  
        children: [
            { path: 'profile-settings', component: UserProfileDetailsPage, title: 'My Profile & Contacts', data: { backNavigationRoute: 'accounts' } },
            // default child
            { path: '', redirectTo: 'profile-settings', pathMatch: 'full' },
            { path: '**', redirectTo: '' }
        ]
    }
];