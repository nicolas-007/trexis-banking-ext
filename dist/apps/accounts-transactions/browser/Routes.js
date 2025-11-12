import "./chunk-RVA4KI76.js";

// apps/accounts-transactions/src/ui-alias.ts
import { AccountsShellPage, AccountsListPage, AccountSummaryPage, TransactionsListPage, TransactionDetailsPage, ManageAccountPage, ManageCardsPage, ManageAlertsPage, AccountDetailsPage } from "@trexis/ui-features-accounts-transactions-ui";

// apps/accounts-transactions/src/app/remote-entry/entry.routes.ts
var routes = [
  {
    path: "",
    children: [
      {
        path: "",
        component: AccountsShellPage,
        children: [
          { path: "", component: AccountsListPage, title: "Accounts", data: { showBackButton: false, description: "Display accounts list." } },
          {
            path: ":acctId",
            component: AccountSummaryPage,
            children: [
              { path: "transactions", component: TransactionsListPage, title: "Account Transactions", data: { description: "Display account transaction list.", backNavigationRoute: "accounts" } },
              { path: "transactions/:transactionId", component: TransactionDetailsPage },
              { path: "manage", component: ManageAccountPage, title: "Account Manage", data: { description: "Manage account properties.", backNavigationRoute: "accounts" } },
              { path: "manage/cards", component: ManageCardsPage },
              { path: "manage/alerts", component: ManageAlertsPage },
              { path: "details", component: AccountDetailsPage, title: "Account Details", data: { description: "Display account details.", backNavigationRoute: "accounts" } },
              { path: "", pathMatch: "full", redirectTo: "transactions" }
            ]
          },
          { path: "**", redirectTo: "" }
        ]
      }
    ]
  }
];
export {
  routes
};
//# sourceMappingURL=Routes.js.map
