import { Routes } from '@angular/router';
import { AccountsShellPage } from './pages/accounts-shell/accounts-shell.page';
import { AccountsListPage } from './pages/accounts-list/accounts-list.page';
import { AccountSummaryPage } from './pages/account-summary/account-summary.page';
import { TransactionsListPage } from './pages/transactions-list/transactions-list.page';
import { TransactionDetailsPage } from './pages/transaction-details/transaction-details.page';
import { ManageAccountPage } from './pages/manage-account/manage-account.page';
import { ManageCardsPage } from './pages/manage-cards/manage-cards.page';
import { ManageAlertsPage } from './pages/manage-alerts/manage-alerts.page';
import { AccountDetailsPage } from './pages/account-details/account-details.page';

export const accountsTransactionsUiRoutes: Routes = [
  {
    path: '',
    component: AccountsShellPage,
    children: [
      { path: '', component: AccountsListPage, data: { title: 'Account List', description: 'Display accounts list.' } },
      {
        path: ':acctId',
        component: AccountSummaryPage,
        children: [
          { path: 'transactions', component: TransactionsListPage, data: { title: 'Account Transactions', description: 'Display account transaction list.' } },
          { path: 'transactions/:transactionId', component: TransactionDetailsPage },
          { path: 'manage', component: ManageAccountPage, data: { title: 'Account Manage', description: 'Manage account properties.' } },
          { path: 'manage/cards', component: ManageCardsPage },
          { path: 'manage/alerts', component: ManageAlertsPage },
          { path: 'details', component: AccountDetailsPage, data: { title: 'Account Details', description: 'Display account details.' } },
          { path: '', pathMatch: 'full', redirectTo: 'transactions' },
        ]
      },
      { path: '**', redirectTo: '' }
    ]
  }
];


