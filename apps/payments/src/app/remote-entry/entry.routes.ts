import { Routes } from '@angular/router';
import {
    TxbPaymentsShellPageComponent,
    TxbMoveMoneyPageComponent,
    TxbExternalAccountsPageComponent,
    TxbScheduledPaymentsPageComponent
} from "@trexis/ui-features-payments-ui";

export const routes: Routes = [
    {
        path: '',
        component: TxbPaymentsShellPageComponent,
        children: [
            { path: '', redirectTo: 'move-money', pathMatch: 'full' },
            { path: 'move-money', component: TxbMoveMoneyPageComponent, pathMatch: 'full', title: 'Move Money', data: { backNavigationRoute: 'accounts' } },
            { path: 'external-accounts', component: TxbExternalAccountsPageComponent, title: 'External Accounts', data: { backNavigationRoute: 'accounts' } },
            { path: 'scheduled', component: TxbScheduledPaymentsPageComponent, title: 'Scheduled Transactions', data: { backNavigationRoute: 'accounts' } }
        ]
    }
];
