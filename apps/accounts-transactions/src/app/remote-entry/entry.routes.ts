import { Route } from '@angular/router';
import { AccountsTransactionsFacade } from '@trexis/business-accounts-transactions-sdk';
import { AccountDetailsPage, AccountSummaryPage, AccountsListPage, AccountsShellPage, ManageAccountPage, ManageAlertsPage, ManageCardsPage, TransactionDetailsPage, TransactionsListPage  } from '../../ui-alias';

export const routes: Route[] = [
  {
    path: '',
    children: [
      {
        path: '',
        component: AccountsShellPage,
        children: [
          { path: '', component: AccountsListPage, title: 'Accounts', data: { showBackButton: false, description: 'Display accounts list.' } },
          {
            path: ':acctId',
            component: AccountSummaryPage,
            children: [
              { path: 'transactions', component: TransactionsListPage, title: 'Account Transactions', data: {  description: 'Display account transaction list.', backNavigationRoute: 'accounts' } },
              { path: 'transactions/:transactionId', component: TransactionDetailsPage },
              { path: 'manage', component: ManageAccountPage, title: 'Account Manage', data: {  description: 'Manage account properties.', backNavigationRoute: 'accounts' } },
              { path: 'manage/cards', component: ManageCardsPage },
              { path: 'manage/alerts', component: ManageAlertsPage },
              { path: 'details', component: AccountDetailsPage, title: 'Account Details', data: {  description: 'Display account details.', backNavigationRoute: 'accounts' } },
              { path: '', pathMatch: 'full', redirectTo: 'transactions' },
            ]
          },
          { path: '**', redirectTo: '' }
        ]
      }
    ]
  },
];
