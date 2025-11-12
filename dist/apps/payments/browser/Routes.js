import "./chunk-RVA4KI76.js";

// apps/payments/src/app/remote-entry/entry.routes.ts
import { TxbPaymentsShellPageComponent, TxbMoveMoneyPageComponent, TxbExternalAccountsPageComponent, TxbScheduledPaymentsPageComponent } from "@trexis/ui-features-payments-ui";
var routes = [
  {
    path: "",
    component: TxbPaymentsShellPageComponent,
    children: [
      { path: "", redirectTo: "move-money", pathMatch: "full" },
      { path: "move-money", component: TxbMoveMoneyPageComponent, pathMatch: "full", title: "Move Money", data: { backNavigationRoute: "accounts" } },
      { path: "external-accounts", component: TxbExternalAccountsPageComponent, title: "External Accounts", data: { backNavigationRoute: "accounts" } },
      { path: "scheduled", component: TxbScheduledPaymentsPageComponent, title: "Scheduled Transactions", data: { backNavigationRoute: "accounts" } }
    ]
  }
];
export {
  routes
};
//# sourceMappingURL=Routes.js.map
