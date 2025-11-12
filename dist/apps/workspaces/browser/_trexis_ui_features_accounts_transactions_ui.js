import {
  Skeleton,
  SkeletonModule
} from "./chunk-VRM2TC26.js";
import "./chunk-MZQYTSRX.js";
import "./chunk-LP6E7XAW.js";
import "./chunk-MGKVIPYK.js";
import {
  __async,
  __spreadValues
} from "./chunk-RVA4KI76.js";

// libs/ui/features/accounts-transactions-ui/src/lib/pages/accounts-shell/accounts-shell.page.ts
import { Component, ViewEncapsulation } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterOutlet } from "@angular/router";
import * as i0 from "@angular/core";
var AccountsShellPage = class _AccountsShellPage {
  static \u0275fac = function AccountsShellPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountsShellPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _AccountsShellPage, selectors: [["trexis-accounts-shell-page"]], decls: 1, vars: 0, template: function AccountsShellPage_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [CommonModule, RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(AccountsShellPage, { className: "AccountsShellPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/accounts-shell/accounts-shell.page.ts", lineNumber: 12 });
})();

// libs/ui/features/accounts-transactions-ui/src/lib/pages/accounts-list/accounts-list.page.ts
import { Component as Component2, ViewEncapsulation as ViewEncapsulation2, inject, signal, computed } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";
import { AccountsTransactionsFacade } from "@trexis/business-accounts-transactions-sdk";
import { WorkspaceFacade } from "@trexis/business-workspace-sdk";

// libs/ui/features/accounts-transactions-ui/src/lib/pages/accounts-list/accounts-list.mock.ts
var MOCK_SECTIONS = [
  {
    id: "checking-1",
    title: "Checking",
    currency: "USD",
    accounts: [
      { id: "1", name: "Everyday Checking", type: "CHECKING", number: "1234", currency: "USD", balance: 2450.37 },
      { id: "2", name: "Business Checking Plus", type: "CHECKING", number: "5343", currency: "USD", balance: 5e4 },
      { id: "3", name: "Stark Test Account 2", type: "CHECKING", number: "8222", currency: "USD", balance: 62242.84 },
      { id: "4", name: "Stark Test Account 1", type: "CHECKING", number: "8001", currency: "USD", balance: 11118.98 }
    ],
    total: 125812.19
  },
  {
    id: "savings-1",
    title: "Savings",
    currency: "USD",
    accounts: [
      { id: "5", name: "High Yield Savings", type: "SAVINGS", number: "6677", currency: "USD", balance: 18250.55 },
      { id: "6", name: "Vacation Fund", type: "SAVINGS", number: "9911", currency: "USD", balance: 3200, showMessage: true, message: "Goal reached soon" }
    ],
    total: 21450.55
  },
  {
    id: "credit-1",
    title: "Credit Cards",
    currency: "USD",
    accounts: [
      { id: "7", name: "Rewards Visa", type: "CREDIT_CARD", number: "4455", currency: "USD", balance: 1250.75, availableCredit: 3750.25, rewardPoints: 12890 },
      { id: "8", name: "Travel Mastercard", type: "CREDIT_CARD", number: "7788", currency: "USD", balance: 402.15, availableCredit: 4597.85, rewardPoints: 5600 }
    ],
    total: 1652.9
  },
  {
    id: "loans-1",
    title: "Loans",
    currency: "USD",
    accounts: [
      { id: "9", name: "Business Loan", type: "LOAN", number: "7262", currency: "USD", balance: 7e4 },
      { id: "10", name: "Auto Loan", type: "LOAN", number: "2211", currency: "USD", balance: 14250 }
    ],
    total: 84250
  },
  {
    id: "invest-1",
    title: "Investments",
    currency: "USD",
    accounts: [
      { id: "11", name: "Brokerage", type: "INVESTMENT", number: "3141", currency: "USD", balance: 256789.42 },
      { id: "12", name: "IRA", type: "INVESTMENT", number: "2718", currency: "USD", balance: 94500 }
    ],
    total: 351289.42
  }
];

// libs/ui/features/accounts-transactions-ui/src/lib/pages/accounts-list/accounts-list.page.ts
import { TxbAccountCardFullComponent } from "@trexis/ui-sdk";
import { ActivatedRoute, Router } from "@angular/router";
import * as i02 from "@angular/core";
import * as i1 from "@angular/common";
var _c0 = () => [0, 1, 2, 3];
function AccountsListPage_div_1_div_5_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 9)(1, "div", 10);
    i02.\u0275\u0275element(2, "p-skeleton", 11);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div", 12)(4, "div", 13);
    i02.\u0275\u0275element(5, "p-skeleton", 14);
    i02.\u0275\u0275elementStart(6, "div");
    i02.\u0275\u0275element(7, "p-skeleton", 15)(8, "p-skeleton", 16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "div", 17);
    i02.\u0275\u0275element(10, "p-skeleton", 18)(11, "p-skeleton", 16);
    i02.\u0275\u0275elementEnd()()();
  }
}
function AccountsListPage_div_1_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 3)(1, "div", 4);
    i02.\u0275\u0275element(2, "p-skeleton", 5)(3, "p-skeleton", 6);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "div", 7);
    i02.\u0275\u0275template(5, AccountsListPage_div_1_div_5_Template, 12, 0, "div", 8);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275property("ngForOf", i02.\u0275\u0275pureFunction0(1, _c0));
  }
}
function AccountsListPage_div_2_section_1_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 26);
    i02.\u0275\u0275listener("click", function AccountsListPage_div_2_section_1_div_9_Template_div_click_0_listener($event) {
      const account_r2 = i02.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(3);
      return i02.\u0275\u0275resetView(ctx_r2.onCardClick($event, account_r2));
    })("keydown", function AccountsListPage_div_2_section_1_div_9_Template_div_keydown_0_listener($event) {
      const account_r2 = i02.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(3);
      return i02.\u0275\u0275resetView(ctx_r2.onCardKeydown($event, account_r2));
    });
    i02.\u0275\u0275elementStart(1, "txb-account-card-full", 27);
    i02.\u0275\u0275pipe(2, "currency");
    i02.\u0275\u0275pipe(3, "currency");
    i02.\u0275\u0275listener("more", function AccountsListPage_div_2_section_1_div_9_Template_txb_account_card_full_more_1_listener() {
      const account_r2 = i02.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(3);
      return i02.\u0275\u0275resetView(ctx_r2.openAccount(account_r2));
    });
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const account_r2 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(3);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("cardName", account_r2.name || account_r2.title || account_r2.id)("subtitle", "..." + (account_r2.number || account_r2.maskedNumber || ""))("accountType", ctx_r2.accountTypeOf(account_r2))("currentBalance", i02.\u0275\u0275pipeBind4(2, 12, account_r2.balances == null ? null : account_r2.balances.available, account_r2.currency || "USD", "symbol", "1.2-2") || "$0.00")("currentBalanceLabel", account_r2.type === "CREDIT_CARD" ? "Current Balance" : "Available Balance")("rewardPoints", account_r2.rewardPoints ? account_r2.rewardPoints.toString() : "")("secondaryAmount", account_r2.availableCredit ? i02.\u0275\u0275pipeBind4(3, 17, account_r2.availableCredit, account_r2.currency, "symbol", "1.2-2") || "$0.00" : "")("secondaryLabel", account_r2.availableCredit ? "Available Credit" : "")("showMessage", account_r2.showMessage || false)("message", account_r2.message || "")("showSignal", true)("ariaLabel", "Account: " + account_r2.name + " ending in " + account_r2.number);
  }
}
function AccountsListPage_div_2_section_1_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "section", 21)(1, "div", 22)(2, "h2", 23);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "div", 17)(5, "div", 23);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275pipe(7, "currency");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(8, "div", 24);
    i02.\u0275\u0275template(9, AccountsListPage_div_2_section_1_div_9_Template, 4, 22, "div", 25);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate2(" ", section_r4.title, " (", section_r4.accounts.length, ") ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", i02.\u0275\u0275pipeBind4(7, 5, section_r4.total, section_r4.currency, "symbol", "1.2-2"), " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275property("ngForOf", section_r4.accounts)("ngForTrackBy", ctx_r2.byAccountId);
  }
}
function AccountsListPage_div_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 19);
    i02.\u0275\u0275template(1, AccountsListPage_div_2_section_1_Template, 10, 10, "section", 20);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("ngForOf", ctx_r2.accountSections())("ngForTrackBy", ctx_r2.trackSection);
  }
}
var AccountsListPage = class _AccountsListPage {
  facade = inject(AccountsTransactionsFacade);
  workspace = inject(WorkspaceFacade);
  router = inject(Router);
  route = inject(ActivatedRoute);
  loading = signal(false);
  accounts = signal([]);
  accountSections = signal([]);
  filters = ["All", "Filter One", "Filter Two", "Filter Three"];
  activeFilter = signal(0);
  view = signal("list");
  five = [0, 0, 0, 0, 0];
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.load();
    });
  }
  load() {
    return __async(this, null, function* () {
      this.loading.set(true);
      try {
        const workspaceId = yield new Promise((resolve) => {
          let sub;
          sub = this.workspace.selectedId().subscribe((id) => {
            resolve(id);
            sub?.unsubscribe();
          });
        });
        if (!workspaceId) {
          console.warn("[AccountsListPage] No workspace selected; using mock sections.");
          this.accountSections.set(MOCK_SECTIONS);
          return;
        }
        let accounts = [];
        try {
          accounts = yield new Promise((resolve, reject) => {
            let sub;
            sub = this.facade.listAccounts(workspaceId).subscribe({
              next: (a) => {
                resolve(a);
                sub?.unsubscribe();
              },
              error: (err) => {
                reject(err);
                sub?.unsubscribe();
              }
            });
          });
        } catch (err) {
          console.error("[AccountsListPage] Failed to load accounts", err);
          accounts = [];
        }
        this.accounts.set(accounts);
        this.accountSections.set(groupAccountsIntoSections(accounts));
      } finally {
        this.loading.set(false);
      }
    });
  }
  total = computed(() => this.accounts().reduce((s, a) => s + (a.balances?.available ?? 0), 0));
  openAccount(account) {
    this.router.navigate([account.id, "transactions"], { relativeTo: this.route });
  }
  onCardClick(evt, account) {
    const target = evt.target;
    if (target.closest("p-button") || target.closest("button") || target.closest("a")) {
      return;
    }
    this.openAccount(account);
  }
  onCardKeydown(evt, account) {
    const key = evt.key.toLowerCase();
    if (key === "enter" || key === " ") {
      evt.preventDefault();
      this.openAccount(account);
    }
  }
  setView(v) {
    this.view.set(v);
  }
  byAccountId = (_, account) => account.id;
  trackSection = (_, s) => s.id;
  accountTypeOf(account) {
    const t = account.type || account.productType || "CHECKING";
    const upper = String(t).toUpperCase();
    if (upper === "SAVINGS")
      return "SAVINGS";
    if (upper === "CREDIT_CARD" || upper === "CREDITCARD" || upper === "CREDIT")
      return "CREDIT_CARD";
    if (upper === "LOAN")
      return "LOAN";
    if (upper === "INVESTMENT")
      return "INVESTMENT";
    return "CHECKING";
  }
  getAccountName(account) {
    return account.title || account.id || "Unnamed Account";
  }
  getAccountNumber(account) {
    return account.maskedNumber ? `...${account.maskedNumber}` : "****";
  }
  getAccountBalance(account, currency) {
    const balance = account.balances?.available ?? 0;
    return `${balance.toFixed(2)} ${currency}`;
  }
  static \u0275fac = function AccountsListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountsListPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _AccountsListPage, selectors: [["trexis-accounts-list-page"]], decls: 3, vars: 2, consts: [[1, "px-3", "sm:px-4", "md:px-6", "lg:px-8", "py-4"], ["class", "relative space-y-4", "aria-busy", "true", 4, "ngIf"], ["class", "space-y-8", 4, "ngIf"], ["aria-busy", "true", 1, "relative", "space-y-4"], [1, "flex", "items-center", "justify-between", "bg-surface-50", "rounded", "px-4", "py-3"], ["width", "12rem", "height", "1.25rem"], ["width", "8rem", "height", "1.25rem"], [1, "space-y-4"], ["class", "relative rounded-lg border border-surface-200 bg-surface-0 p-5", 4, "ngFor", "ngForOf"], [1, "relative", "rounded-lg", "border", "border-surface-200", "bg-surface-0", "p-5"], [1, "absolute", "top-3", "right-4"], ["width", "1.5rem", "height", "1rem"], [1, "flex", "items-start", "justify-between", "gap-4"], [1, "flex", "items-center", "gap-3"], ["width", "1.5rem", "height", "1.5rem", "styleClass", "rounded-full"], ["width", "16rem", "styleClass", "mb-2"], ["width", "7rem", "height", ".75rem"], [1, "text-right"], ["width", "8rem", "height", "1.25rem", "styleClass", "mb-2"], [1, "space-y-8"], ["class", "space-y-2", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "space-y-2"], [1, "flex", "items-center", "justify-between"], [1, "text-lg", "font-semibold", "text-text-primary"], [1, "flex", "flex-col", "gap-2.5"], ["class", "cursor-pointer block w-full text-left", "role", "button", "tabindex", "0", 3, "click", "keydown", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["role", "button", "tabindex", "0", 1, "cursor-pointer", "block", "w-full", "text-left", 3, "click", "keydown"], [3, "more", "cardName", "subtitle", "accountType", "currentBalance", "currentBalanceLabel", "rewardPoints", "secondaryAmount", "secondaryLabel", "showMessage", "message", "showSignal", "ariaLabel"]], template: function AccountsListPage_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "div", 0);
      i02.\u0275\u0275template(1, AccountsListPage_div_1_Template, 6, 2, "div", 1)(2, AccountsListPage_div_2_Template, 2, 2, "div", 2);
      i02.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i02.\u0275\u0275advance();
      i02.\u0275\u0275property("ngIf", ctx.loading());
      i02.\u0275\u0275advance();
      i02.\u0275\u0275property("ngIf", !ctx.loading());
    }
  }, dependencies: [CommonModule2, i1.NgForOf, i1.NgIf, i1.CurrencyPipe, TxbAccountCardFullComponent, SkeletonModule, Skeleton], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(AccountsListPage, { className: "AccountsListPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/accounts-list/accounts-list.page.ts", lineNumber: 20 });
})();
function groupAccountsIntoSections(accounts) {
  const byType = /* @__PURE__ */ new Map();
  for (const a of accounts) {
    const key = a.productType ?? "OTHER";
    byType.set(key, [...byType.get(key) ?? [], a]);
  }
  return Array.from(byType.entries()).map(([type, items], i) => ({
    id: `${type}-${i}`,
    title: type,
    currency: "USD",
    total: items.reduce((s, x) => s + (x.balances?.available ?? 0), 0),
    accounts: items
  }));
}

// libs/ui/features/accounts-transactions-ui/src/lib/pages/account-summary/account-summary.page.ts
import { Component as Component3, ViewEncapsulation as ViewEncapsulation3, inject as inject2, DestroyRef, signal as signal2 } from "@angular/core";
import { CommonModule as CommonModule3 } from "@angular/common";
import { ActivatedRoute as ActivatedRoute2, RouterOutlet as RouterOutlet2 } from "@angular/router";
import { TxbTabbarTabsComponent, TxbAccountSummaryCardComponent } from "@trexis/ui-sdk";
import { AccountsTransactionsFacade as AccountsTransactionsFacade2 } from "@trexis/business-accounts-transactions-sdk";
import { WorkspaceFacade as WorkspaceFacade2 } from "@trexis/business-workspace-sdk";
import { switchMap } from "rxjs/operators";
import { from } from "rxjs";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import * as i03 from "@angular/core";
var _c02 = () => ["transactions"];
var _c1 = (a0) => ({ id: "transactions", label: "Transactions", link: a0 });
var _c2 = () => ["manage"];
var _c3 = (a0) => ({ id: "manage", label: "Manage", link: a0 });
var _c4 = () => ["details"];
var _c5 = (a0) => ({ id: "details", label: "Details", link: a0 });
var _c6 = (a0, a1, a2) => [a0, a1, a2];
var AccountSummaryPage = class _AccountSummaryPage {
  facade = inject2(AccountsTransactionsFacade2);
  workspace = inject2(WorkspaceFacade2);
  route = inject2(ActivatedRoute2);
  destroyRef = inject2(DestroyRef);
  availableCurrency = signal2("$0.00");
  currentCurrency = signal2("$0.00");
  loading = () => this.facade.loading();
  ngOnInit() {
    const selfId = this.route.snapshot.paramMap.get("acctId");
    const parentId = this.route.parent?.snapshot.paramMap.get("acctId") ?? null;
    const id = selfId ?? parentId;
    if (id)
      this.load(id);
    this.route.parent?.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((pm) => {
      const nextId = pm.get("acctId");
      if (nextId)
        this.load(nextId);
    });
  }
  load(accountId) {
    from(this.workspace.ensureSelected()).pipe(switchMap((wsId) => this.facade.getAccountDetails(wsId, accountId)), takeUntilDestroyed(this.destroyRef)).subscribe((a) => {
      const avail = Number(a?.balances?.available ?? a?.balances?.availableBalance ?? 0);
      const curr = Number(a?.balances?.current ?? a?.balances?.currentBalance ?? 0);
      const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
      const nextAvail = fmt.format(avail);
      const nextCurr = fmt.format(curr);
      if (nextAvail !== this.availableCurrency())
        this.availableCurrency.set(nextAvail);
      if (nextCurr !== this.currentCurrency())
        this.currentCurrency.set(nextCurr);
    });
  }
  static \u0275fac = function AccountSummaryPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountSummaryPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _AccountSummaryPage, selectors: [["trexis-account-summary-page"]], decls: 5, vars: 17, consts: [[3, "availableBalance", "currentBalance", "loading"], [3, "tabs"]], template: function AccountSummaryPage_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275elementStart(0, "section");
      i03.\u0275\u0275element(1, "txb-account-summary-card", 0)(2, "txb-tabbar-tabs", 1);
      i03.\u0275\u0275elementStart(3, "div");
      i03.\u0275\u0275element(4, "router-outlet");
      i03.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i03.\u0275\u0275advance();
      i03.\u0275\u0275property("availableBalance", ctx.availableCurrency())("currentBalance", ctx.currentCurrency())("loading", ctx.loading());
      i03.\u0275\u0275advance();
      i03.\u0275\u0275property("tabs", i03.\u0275\u0275pureFunction3(13, _c6, i03.\u0275\u0275pureFunction1(5, _c1, i03.\u0275\u0275pureFunction0(4, _c02)), i03.\u0275\u0275pureFunction1(8, _c3, i03.\u0275\u0275pureFunction0(7, _c2)), i03.\u0275\u0275pureFunction1(11, _c5, i03.\u0275\u0275pureFunction0(10, _c4))));
    }
  }, dependencies: [CommonModule3, RouterOutlet2, TxbTabbarTabsComponent, TxbAccountSummaryCardComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(AccountSummaryPage, { className: "AccountSummaryPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/account-summary/account-summary.page.ts", lineNumber: 18 });
})();

// libs/ui/features/accounts-transactions-ui/src/lib/pages/transactions-list/transactions-list.page.ts
import { Component as Component4, ViewEncapsulation as ViewEncapsulation4, inject as inject3 } from "@angular/core";
import { CommonModule as CommonModule4, CurrencyPipe as CurrencyPipe2, NgIf as NgIf2, NgForOf as NgForOf2, DOCUMENT } from "@angular/common";
import { TxbSearchFilterRowComponent, TxbTransactionCardComponent, TxbTransactionSectionLabelComponent, TxbTransactionsFiltersPanelComponent, TxbTransactionMonthLabelComponent, TxbTransactionCardCheckHoldComponent, TxbTransactionDetailComponent, TxbCdkDialogComponent, TXB_DIALOG_OPEN } from "@trexis/ui-sdk";
import { AccountsTransactionsFacade as AccountsTransactionsFacade3, buildSearchFiltersFromUi } from "@trexis/business-accounts-transactions-sdk";
import { ActivatedRoute as ActivatedRoute3 } from "@angular/router";
import * as i04 from "@angular/core";
import * as i12 from "@angular/common";
var _c03 = () => [0, 1, 2];
function TransactionsListPage_div_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275elementStart(1, "article", 11);
    i04.\u0275\u0275element(2, "div", 12);
    i04.\u0275\u0275elementStart(3, "div", 13);
    i04.\u0275\u0275element(4, "div", 14);
    i04.\u0275\u0275elementStart(5, "div", 15)(6, "div", 16);
    i04.\u0275\u0275element(7, "div", 17)(8, "div", 18);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(9, "div", 19);
    i04.\u0275\u0275element(10, "div", 20)(11, "div", 21);
    i04.\u0275\u0275elementEnd()()()();
    i04.\u0275\u0275elementContainerEnd();
  }
}
function TransactionsListPage_div_4_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementStart(0, "div", 10);
    i04.\u0275\u0275template(1, TransactionsListPage_div_4_ng_container_1_Template, 12, 0, "ng-container", 9);
    i04.\u0275\u0275element(2, "br");
    i04.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("ngForOf", i04.\u0275\u0275pureFunction0(1, _c03));
  }
}
function TransactionsListPage_txb_transaction_section_label_5_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275element(0, "txb-transaction-section-label", 22);
  }
  if (rf & 2) {
    const ctx_r0 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275property("count", ctx_r0.pending.length);
  }
}
function TransactionsListPage_div_6_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275element(1, "txb-transaction-card-check-hold", 25);
    i04.\u0275\u0275pipe(2, "currency");
    i04.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = i04.\u0275\u0275nextContext().$implicit;
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("date", t_r2.date)("description", t_r2.description)("amount", i04.\u0275\u0275pipeBind4(2, 3, t_r2.amount, t_r2.currencyCode || "USD", "symbol", "1.2-2") || "$0.00");
  }
}
function TransactionsListPage_div_6_ng_container_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "txb-transaction-card", 26);
    i04.\u0275\u0275pipe(1, "currency");
    i04.\u0275\u0275pipe(2, "currency");
    i04.\u0275\u0275listener("click", function TransactionsListPage_div_6_ng_container_1_ng_template_2_Template_txb_transaction_card_click_0_listener() {
      i04.\u0275\u0275restoreView(_r3);
      const t_r2 = i04.\u0275\u0275nextContext().$implicit;
      const ctx_r0 = i04.\u0275\u0275nextContext(2);
      return i04.\u0275\u0275resetView(ctx_r0.openDetail(t_r2));
    })("keydown.enter", function TransactionsListPage_div_6_ng_container_1_ng_template_2_Template_txb_transaction_card_keydown_enter_0_listener() {
      i04.\u0275\u0275restoreView(_r3);
      const t_r2 = i04.\u0275\u0275nextContext().$implicit;
      const ctx_r0 = i04.\u0275\u0275nextContext(2);
      return i04.\u0275\u0275resetView(ctx_r0.openDetail(t_r2));
    })("keydown.space", function TransactionsListPage_div_6_ng_container_1_ng_template_2_Template_txb_transaction_card_keydown_space_0_listener($event) {
      i04.\u0275\u0275restoreView(_r3);
      const t_r2 = i04.\u0275\u0275nextContext().$implicit;
      const ctx_r0 = i04.\u0275\u0275nextContext(2);
      $event.preventDefault();
      return i04.\u0275\u0275resetView(ctx_r0.openDetail(t_r2));
    });
    i04.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    const t_r2 = i04.\u0275\u0275nextContext().$implicit;
    const ctx_r0 = i04.\u0275\u0275nextContext(2);
    i04.\u0275\u0275property("date", t_r2.date)("merchantName", t_r2.description)("amount", i04.\u0275\u0275pipeBind4(1, 6, t_r2.amount, t_r2.currencyCode || "USD", "symbol", "1.2-2") || "$0.00")("category", t_r2.category || "Uncategorized")("balance", (tmp_9_0 = i04.\u0275\u0275pipeBind4(2, 11, (tmp_9_0 = t_r2.runningBalance) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : 0, t_r2.currencyCode || "USD", "symbol", "1.2-2")) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : "")("transactionType", ctx_r0.iconType(t_r2));
  }
}
function TransactionsListPage_div_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275template(1, TransactionsListPage_div_6_ng_container_1_ng_container_1_Template, 3, 8, "ng-container", 24)(2, TransactionsListPage_div_6_ng_container_1_ng_template_2_Template, 3, 16, "ng-template", null, 0, i04.\u0275\u0275templateRefExtractor);
    i04.\u0275\u0275element(4, "br");
    i04.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const defaultPending_r4 = i04.\u0275\u0275reference(3);
    const ctx_r0 = i04.\u0275\u0275nextContext(2);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("ngIf", ctx_r0.isCheckTransaction(t_r2))("ngIfElse", defaultPending_r4);
  }
}
function TransactionsListPage_div_6_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementStart(0, "div", 23);
    i04.\u0275\u0275template(1, TransactionsListPage_div_6_ng_container_1_Template, 5, 2, "ng-container", 9);
    i04.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("ngForOf", ctx_r0.pending);
  }
}
function TransactionsListPage_txb_transaction_section_label_7_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275element(0, "txb-transaction-section-label", 27);
  }
  if (rf & 2) {
    i04.\u0275\u0275property("showCount", false);
  }
}
function TransactionsListPage_ng_container_8_div_2_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275element(1, "txb-transaction-card-check-hold", 25);
    i04.\u0275\u0275pipe(2, "currency");
    i04.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r5 = i04.\u0275\u0275nextContext().$implicit;
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("date", t_r5.date)("description", t_r5.description)("amount", i04.\u0275\u0275pipeBind4(2, 3, t_r5.amount, t_r5.currencyCode || "USD", "symbol", "1.2-2") || "$0.00");
  }
}
function TransactionsListPage_ng_container_8_div_2_ng_container_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "txb-transaction-card", 26);
    i04.\u0275\u0275pipe(1, "currency");
    i04.\u0275\u0275pipe(2, "currency");
    i04.\u0275\u0275listener("click", function TransactionsListPage_ng_container_8_div_2_ng_container_1_ng_template_2_Template_txb_transaction_card_click_0_listener() {
      i04.\u0275\u0275restoreView(_r6);
      const t_r5 = i04.\u0275\u0275nextContext().$implicit;
      const ctx_r0 = i04.\u0275\u0275nextContext(3);
      return i04.\u0275\u0275resetView(ctx_r0.openDetail(t_r5));
    })("keydown.enter", function TransactionsListPage_ng_container_8_div_2_ng_container_1_ng_template_2_Template_txb_transaction_card_keydown_enter_0_listener() {
      i04.\u0275\u0275restoreView(_r6);
      const t_r5 = i04.\u0275\u0275nextContext().$implicit;
      const ctx_r0 = i04.\u0275\u0275nextContext(3);
      return i04.\u0275\u0275resetView(ctx_r0.openDetail(t_r5));
    })("keydown.space", function TransactionsListPage_ng_container_8_div_2_ng_container_1_ng_template_2_Template_txb_transaction_card_keydown_space_0_listener($event) {
      i04.\u0275\u0275restoreView(_r6);
      const t_r5 = i04.\u0275\u0275nextContext().$implicit;
      const ctx_r0 = i04.\u0275\u0275nextContext(3);
      $event.preventDefault();
      return i04.\u0275\u0275resetView(ctx_r0.openDetail(t_r5));
    });
    i04.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_11_0;
    const t_r5 = i04.\u0275\u0275nextContext().$implicit;
    const ctx_r0 = i04.\u0275\u0275nextContext(3);
    i04.\u0275\u0275property("date", t_r5.date)("merchantName", t_r5.description)("amount", i04.\u0275\u0275pipeBind4(1, 6, t_r5.amount, t_r5.currencyCode || "USD", "symbol", "1.2-2") || "$0.00")("category", t_r5.category || "Uncategorized")("balance", (tmp_11_0 = i04.\u0275\u0275pipeBind4(2, 11, (tmp_11_0 = t_r5.runningBalance) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : 0, t_r5.currencyCode || "USD", "symbol", "1.2-2")) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : "")("transactionType", ctx_r0.iconType(t_r5));
  }
}
function TransactionsListPage_ng_container_8_div_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275template(1, TransactionsListPage_ng_container_8_div_2_ng_container_1_ng_container_1_Template, 3, 8, "ng-container", 24)(2, TransactionsListPage_ng_container_8_div_2_ng_container_1_ng_template_2_Template, 3, 16, "ng-template", null, 1, i04.\u0275\u0275templateRefExtractor);
    i04.\u0275\u0275element(4, "br");
    i04.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r5 = ctx.$implicit;
    const defaultCompleted_r7 = i04.\u0275\u0275reference(3);
    const ctx_r0 = i04.\u0275\u0275nextContext(3);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("ngIf", ctx_r0.isCheckTransaction(t_r5))("ngIfElse", defaultCompleted_r7);
  }
}
function TransactionsListPage_ng_container_8_div_2_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementStart(0, "div", 23);
    i04.\u0275\u0275template(1, TransactionsListPage_ng_container_8_div_2_ng_container_1_Template, 5, 2, "ng-container", 9);
    i04.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r8 = i04.\u0275\u0275nextContext().$implicit;
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("ngForOf", g_r8.items);
  }
}
function TransactionsListPage_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275element(1, "txb-transaction-month-label", 28);
    i04.\u0275\u0275template(2, TransactionsListPage_ng_container_8_div_2_Template, 2, 1, "div", 7);
    i04.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const g_r8 = ctx.$implicit;
    const ctx_r0 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("label", g_r8.label)("totalAmount", g_r8.total)("sticky", true)("elevated", true)("showDivider", true);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("ngIf", !ctx_r0.loading());
  }
}
var TransactionsListPage = class _TransactionsListPage {
  facade = inject3(AccountsTransactionsFacade3);
  route = inject3(ActivatedRoute3);
  doc = inject3(DOCUMENT);
  isExpanded = false;
  _query = "";
  get query() {
    return this._query;
  }
  set query(v) {
    this._query = v ?? "";
    if ((this._query || "").trim() === "") {
      if (this.accountId) {
        this.applyFilters(this.filters);
      }
    }
  }
  filtersOpen = false;
  filters = {
    transactionType: "All Transactions",
    category: "All Categories",
    dates: "Past 90 Days",
    amountFrom: "$0.00",
    amountTo: "$500.00",
    checkNumberFrom: "0000",
    checkNumberTo: "1234"
  };
  // data
  accountId = null;
  all = [];
  pending = [];
  completedGroups = [];
  loading = () => this.facade.loading();
  // CDK dialog bridge
  openDialog = inject3(TXB_DIALOG_OPEN);
  constructor() {
    const selfId = this.route.snapshot.paramMap.get("acctId");
    const parentId = this.route.parent?.snapshot.paramMap.get("acctId") ?? null;
    const id = selfId ?? parentId;
    this.accountId = id;
    if (id) {
      this.load(id);
    }
    this.route.parent?.paramMap.subscribe((pm) => {
      const nextId = pm.get("acctId");
      if (nextId && nextId !== this.accountId) {
        this.accountId = nextId;
        this.load(nextId);
      }
    });
  }
  load(accountId) {
    this.facade.listTransactions(accountId).subscribe((page) => {
      this.all = page.items ?? [];
      this.partition();
    });
  }
  partition() {
    const safeItems = Array.isArray(this.all) ? this.all : [];
    this.pending = safeItems.filter((t) => !!t?.pending);
    const completed = safeItems.filter((t) => !t?.pending);
    const map4 = /* @__PURE__ */ new Map();
    for (const t of completed) {
      const d = new Date(t.date);
      const y = isNaN(d.getTime()) ? "0000" : String(d.getFullYear());
      const m = isNaN(d.getTime()) ? "00" : String(d.getMonth() + 1).padStart(2, "0");
      const key = `${y}-${m}`;
      const label = isNaN(d.getTime()) ? "Month" : new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(d);
      const entry = map4.get(key) ?? { label, total: 0, items: [] };
      entry.items.push(t);
      entry.total += Number(t.amount || 0);
      map4.set(key, entry);
    }
    this.completedGroups = Array.from(map4.entries()).sort((a, b) => a[0] < b[0] ? 1 : -1).map(([key, v]) => __spreadValues({ key }, v));
  }
  // ---- Type helpers to switch cards ----
  isCheckTransaction(t) {
    const type = String(t?.type ?? "").toUpperCase();
    const desc = String(t?.description ?? "").toUpperCase();
    const cat = String(t?.category ?? "").toUpperCase();
    return type.includes("CHECK") || cat.includes("CHECK") || /CHECK\s*#?\d+/i.test(desc);
  }
  isMobileDeposit(t) {
    const type = String(t?.type ?? "").toUpperCase();
    const desc = String(t?.description ?? "").toUpperCase();
    return type.includes("MOBILE") || desc.includes("MOBILE DEPOSIT");
  }
  // Normalize backend types (e.g., TRANSFER, ACHPAYMENT) to icon token names
  iconType(t) {
    const rawType = String(t?.type ?? "").toUpperCase();
    const direction = String(t?.direction ?? "").toUpperCase();
    if (rawType.includes("ACH"))
      return "ach";
    if (rawType.includes("BILL"))
      return "billpay";
    if (this.isCheckTransaction(t))
      return "check";
    if (rawType.includes("LOAN"))
      return "loan";
    if (rawType.includes("TRANSFER"))
      return direction === "CREDIT" ? "credit" : "debit";
    if (direction === "CREDIT")
      return "credit";
    if (direction === "DEBIT")
      return "debit";
    return "default";
  }
  openFilters() {
    this.filtersOpen = !this.filtersOpen;
  }
  applyFilters(f) {
    this.filters = f;
    if (!this.accountId)
      return;
    const uiFilters = this.buildUiFiltersFromTxb(f, this.query);
    const searchFilters = buildSearchFiltersFromUi(uiFilters, { currencySymbol: "$" });
    const hasFilters = (searchFilters?.length ?? 0) > 0;
    const obs = hasFilters ? this.facade.searchTransactions(this.accountId, searchFilters) : this.facade.listTransactions(this.accountId);
    obs.subscribe((page) => {
      this.all = page.items ?? [];
      this.partition();
    });
    this.filtersOpen = false;
  }
  buildUiFiltersFromTxb(f, q) {
    const DEF = {
      transactionType: "All Transactions",
      category: "All Categories",
      dates: "Past 90 Days",
      amountFrom: "$0.00",
      amountTo: "$500.00",
      checkNumberFrom: "0000",
      checkNumberTo: "1234"
    };
    let type;
    const tRaw = (f?.transactionType || "").toString();
    if (tRaw && tRaw !== DEF.transactionType) {
      const t = tRaw.toLowerCase();
      if (t.includes("debit"))
        type = "DEBIT";
      else if (t.includes("credit"))
        type = "CREDIT";
    }
    let periodType;
    const datesRaw = (f?.dates || "").toString();
    if (datesRaw && datesRaw !== DEF.dates) {
      const m = datesRaw.match(/(\d{1,3})/);
      if (m)
        periodType = m[1];
    }
    let executedAmount;
    const fromA = (f?.amountFrom || "").toString().trim();
    const toA = (f?.amountTo || "").toString().trim();
    const amountsAreDefault = fromA === DEF.amountFrom && toA === DEF.amountTo;
    if (!amountsAreDefault) {
      if (fromA && toA)
        executedAmount = `${fromA}-${toA}`;
      else if (fromA)
        executedAmount = `> ${fromA}`;
      else if (toA)
        executedAmount = `< ${toA}`;
    }
    let checkNumber;
    const fromC = (f?.checkNumberFrom || "").toString().trim();
    const toC = (f?.checkNumberTo || "").toString().trim();
    const checksAreDefault = fromC === DEF.checkNumberFrom && toC === DEF.checkNumberTo;
    if (!checksAreDefault) {
      if (fromC && toC)
        checkNumber = `${fromC}-${toC}`;
      else if (fromC)
        checkNumber = `> ${fromC}`;
      else if (toC)
        checkNumber = `< ${toC}`;
    }
    const description = (q || "").trim() || void 0;
    return { type, periodType, executedAmount, checkNumber, description };
  }
  onAddNew() {
  }
  openDetail(t) {
    if (!t)
      return;
    const currency = t.currencyCode || "USD";
    const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const amountNum = Number(t.amount || 0);
    const amountStr = `${amountNum >= 0 ? "+ " : "- "}${fmt.format(Math.abs(amountNum))}`;
    const balanceNum = Number(t.runningBalance ?? 0);
    const balanceStr = fmt.format(balanceNum);
    const d = (iso) => {
      const date = iso ? new Date(iso) : /* @__PURE__ */ new Date();
      if (isNaN(date.getTime()))
        return "";
      return new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(date);
    };
    const typeKey = this.iconType(t);
    const cssVar = this.cssVarForIcon(typeKey);
    const iconUrl = this.readCssVarUrl(cssVar);
    this.openDialog(TxbCdkDialogComponent, {
      data: {
        component: TxbTransactionDetailComponent,
        props: {
          amount: amountStr,
          balance: balanceStr,
          created: d(t.date),
          executed: d(t.date),
          posted: d(t.date),
          iconSrc: iconUrl || void 0
        }
      },
      width: "auto",
      height: "auto",
      ariaLabel: "Transaction details",
      panelClass: [
        "w-[90vw]",
        "max-w-[90vw]",
        "max-h-[90vh]",
        "sm:w-[480px]",
        "sm:h-auto",
        "m-0",
        "rounded",
        "border-none",
        "shadow",
        "bg-surface-0",
        "flex",
        "flex-col"
      ],
      backdropClass: ["cdk-overlay-dark-backdrop", "bg-black/50"],
      closeOnBackdrop: true
    });
  }
  cssVarForIcon(kind) {
    switch ((kind || "default").toLowerCase()) {
      case "ach":
        return "--ds-transaction-icon-ach-url";
      case "billpay":
        return "--ds-transaction-icon-billpay-url";
      case "check":
        return "--ds-transaction-icon-check-url";
      case "credit":
        return "--ds-transaction-icon-credit-url";
      case "debit":
        return "--ds-transaction-icon-debit-url";
      case "loan":
        return "--ds-transaction-icon-loan-url";
      default:
        return "--ds-transaction-icon-default-url";
    }
  }
  readCssVarUrl(varName) {
    try {
      const raw = getComputedStyle(this.doc.documentElement).getPropertyValue(varName).trim();
      if (!raw)
        return "";
      return raw.replace(/(^url\(|\)$|["'])/g, "");
    } catch {
      return "";
    }
  }
  static \u0275fac = function TransactionsListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TransactionsListPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _TransactionsListPage, selectors: [["trexis-transactions-list-page"]], decls: 9, vars: 8, consts: [["defaultPending", ""], ["defaultCompleted", ""], [1, "relative"], [3, "valueChange", "filterClick", "search", "value"], [3, "modelChange", "apply", "close", "open", "model"], ["class", "px-3 sm:px-4 md:px-6 lg:px-8 py-2 space-y-3", "aria-busy", "true", 4, "ngIf"], ["label", "Pending", 3, "count", 4, "ngIf"], ["class", "px-3 sm:px-4 md:px-6 lg:px-8 py-2", 4, "ngIf"], ["label", "Completed", 3, "showCount", 4, "ngIf"], [4, "ngFor", "ngForOf"], ["aria-busy", "true", 1, "px-3", "sm:px-4", "md:px-6", "lg:px-8", "py-2", "space-y-3"], [1, "flex", "items-center", "gap-3.5", "px-3.5", "py-3", "bg-surface-0", "rounded", "shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)]", "w-full"], [1, "w-[25px]", "h-[25px]", "rounded", "bg-surface-200", "animate-pulse"], [1, "flex", "flex-col", "gap-2", "flex-1"], [1, "h-3", "w-24", "bg-surface-200", "rounded", "animate-pulse"], [1, "flex", "items-start", "justify-between", "gap-2", "w-full"], [1, "flex-1", "min-w-0", "pr-2"], [1, "h-4", "w-3/4", "bg-surface-200", "rounded", "animate-pulse", "mb-1"], [1, "h-3", "w-1/2", "bg-surface-200", "rounded", "animate-pulse"], [1, "w-[91px]", "sm:w-[110px]", "md:w-[120px]"], [1, "h-4", "w-full", "bg-surface-200", "rounded", "animate-pulse", "mb-1"], [1, "h-3", "w-4/5", "bg-surface-200", "rounded", "animate-pulse"], ["label", "Pending", 3, "count"], [1, "px-3", "sm:px-4", "md:px-6", "lg:px-8", "py-2"], [4, "ngIf", "ngIfElse"], [3, "date", "description", "amount"], [3, "click", "keydown.enter", "keydown.space", "date", "merchantName", "amount", "category", "balance", "transactionType"], ["label", "Completed", 3, "showCount"], ["currencyCode", "USD", 3, "label", "totalAmount", "sticky", "elevated", "showDivider"]], template: function TransactionsListPage_Template(rf, ctx) {
    if (rf & 1) {
      i04.\u0275\u0275elementStart(0, "div", 2)(1, "txb-search-filter-row", 3);
      i04.\u0275\u0275twoWayListener("valueChange", function TransactionsListPage_Template_txb_search_filter_row_valueChange_1_listener($event) {
        i04.\u0275\u0275twoWayBindingSet(ctx.query, $event) || (ctx.query = $event);
        return $event;
      });
      i04.\u0275\u0275listener("filterClick", function TransactionsListPage_Template_txb_search_filter_row_filterClick_1_listener() {
        return ctx.openFilters();
      })("search", function TransactionsListPage_Template_txb_search_filter_row_search_1_listener() {
        return ctx.applyFilters(ctx.filters);
      });
      i04.\u0275\u0275elementEnd();
      i04.\u0275\u0275elementStart(2, "txb-transactions-filters-panel", 4);
      i04.\u0275\u0275twoWayListener("modelChange", function TransactionsListPage_Template_txb_transactions_filters_panel_modelChange_2_listener($event) {
        i04.\u0275\u0275twoWayBindingSet(ctx.filters, $event) || (ctx.filters = $event);
        return $event;
      });
      i04.\u0275\u0275listener("apply", function TransactionsListPage_Template_txb_transactions_filters_panel_apply_2_listener($event) {
        ctx.applyFilters($event);
        return ctx.filtersOpen = false;
      })("close", function TransactionsListPage_Template_txb_transactions_filters_panel_close_2_listener() {
        return ctx.filtersOpen = false;
      });
      i04.\u0275\u0275elementEnd()();
      i04.\u0275\u0275element(3, "br");
      i04.\u0275\u0275template(4, TransactionsListPage_div_4_Template, 3, 2, "div", 5)(5, TransactionsListPage_txb_transaction_section_label_5_Template, 1, 1, "txb-transaction-section-label", 6)(6, TransactionsListPage_div_6_Template, 2, 1, "div", 7)(7, TransactionsListPage_txb_transaction_section_label_7_Template, 1, 1, "txb-transaction-section-label", 8)(8, TransactionsListPage_ng_container_8_Template, 3, 6, "ng-container", 9);
    }
    if (rf & 2) {
      i04.\u0275\u0275advance();
      i04.\u0275\u0275twoWayProperty("value", ctx.query);
      i04.\u0275\u0275advance();
      i04.\u0275\u0275property("open", ctx.filtersOpen);
      i04.\u0275\u0275twoWayProperty("model", ctx.filters);
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275property("ngIf", ctx.loading());
      i04.\u0275\u0275advance();
      i04.\u0275\u0275property("ngIf", !ctx.loading() && ctx.pending && ctx.pending.length);
      i04.\u0275\u0275advance();
      i04.\u0275\u0275property("ngIf", !ctx.loading() && ctx.pending && ctx.pending.length);
      i04.\u0275\u0275advance();
      i04.\u0275\u0275property("ngIf", !ctx.loading());
      i04.\u0275\u0275advance();
      i04.\u0275\u0275property("ngForOf", ctx.completedGroups);
    }
  }, dependencies: [
    CommonModule4,
    i12.NgForOf,
    i12.NgIf,
    i12.CurrencyPipe,
    TxbTransactionCardComponent,
    TxbTransactionSectionLabelComponent,
    TxbSearchFilterRowComponent,
    TxbTransactionsFiltersPanelComponent,
    TxbTransactionMonthLabelComponent,
    TxbTransactionCardCheckHoldComponent
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(TransactionsListPage, { className: "TransactionsListPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/transactions-list/transactions-list.page.ts", lineNumber: 19 });
})();

// libs/ui/features/accounts-transactions-ui/src/lib/pages/transaction-details/transaction-details.page.ts
import { Component as Component5, ViewEncapsulation as ViewEncapsulation5 } from "@angular/core";
import { CommonModule as CommonModule5 } from "@angular/common";
import * as i05 from "@angular/core";
var TransactionDetailsPage = class _TransactionDetailsPage {
  static \u0275fac = function TransactionDetailsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TransactionDetailsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _TransactionDetailsPage, selectors: [["trexis-transaction-details-page"]], decls: 0, vars: 0, template: function TransactionDetailsPage_Template(rf, ctx) {
  }, dependencies: [CommonModule5], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(TransactionDetailsPage, { className: "TransactionDetailsPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/transaction-details/transaction-details.page.ts", lineNumber: 11 });
})();

// libs/ui/features/accounts-transactions-ui/src/lib/pages/manage-account/manage-account.page.ts
import { Component as Component6, ViewEncapsulation as ViewEncapsulation6, inject as inject4, DestroyRef as DestroyRef2 } from "@angular/core";
import { CommonModule as CommonModule6 } from "@angular/common";
import { TxbManageCardsToolsComponent, TxbMenuListComponent } from "@trexis/ui-sdk";
import { AccountsTransactionsFacade as AccountsTransactionsFacade4 } from "@trexis/business-accounts-transactions-sdk";
import { ActivatedRoute as ActivatedRoute4 } from "@angular/router";
import { map, filter, switchMap as switchMap2, finalize } from "rxjs/operators";
import { takeUntilDestroyed as takeUntilDestroyed2 } from "@angular/core/rxjs-interop";
import * as i06 from "@angular/core";
import * as i13 from "@angular/common";
var _c04 = () => [];
function ManageAccountPage_div_1_Template(rf, ctx) {
  if (rf & 1) {
    i06.\u0275\u0275elementStart(0, "div", 4)(1, "div", 5);
    i06.\u0275\u0275element(2, "div", 6)(3, "div", 7);
    i06.\u0275\u0275elementEnd();
    i06.\u0275\u0275element(4, "div", 8);
    i06.\u0275\u0275elementStart(5, "div", 5);
    i06.\u0275\u0275element(6, "div", 9)(7, "div", 7);
    i06.\u0275\u0275elementEnd()();
  }
}
function ManageAccountPage_txb_manage_cards_tools_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i06.\u0275\u0275getCurrentView();
    i06.\u0275\u0275elementStart(0, "txb-manage-cards-tools", 10);
    i06.\u0275\u0275listener("cardMenuClick", function ManageAccountPage_txb_manage_cards_tools_2_Template_txb_manage_cards_tools_cardMenuClick_0_listener($event) {
      i06.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i06.\u0275\u0275nextContext();
      return i06.\u0275\u0275resetView(ctx_r1.onCardMenuClick($event));
    });
    i06.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i06.\u0275\u0275nextContext();
    i06.\u0275\u0275property("card", ctx_r1.singleCardData)("cardMenuItems", i06.\u0275\u0275pureFunction0(2, _c04));
  }
}
function ManageAccountPage_txb_menu_list_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i06.\u0275\u0275getCurrentView();
    i06.\u0275\u0275elementStart(0, "txb-menu-list", 11);
    i06.\u0275\u0275listener("itemClick", function ManageAccountPage_txb_menu_list_3_Template_txb_menu_list_itemClick_0_listener($event) {
      i06.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i06.\u0275\u0275nextContext();
      return i06.\u0275\u0275resetView(ctx_r1.onAccountMenuItemClicked($event));
    });
    i06.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i06.\u0275\u0275nextContext();
    i06.\u0275\u0275property("title", "Account Services & Tools")("items", ctx_r1.menuItems);
  }
}
var ManageAccountPage = class _ManageAccountPage {
  facade = inject4(AccountsTransactionsFacade4);
  route = inject4(ActivatedRoute4);
  destroyRef = inject4(DestroyRef2);
  cards = [];
  menuItems = [];
  loading = true;
  ngOnInit() {
    const param$ = (this.route.parent?.paramMap ?? this.route.paramMap).pipe(map((pm) => pm.get("acctId")), filter((id) => !!id));
    param$.pipe(switchMap2((acctId) => {
      this.loading = true;
      return this.facade.listAccountCards(acctId).pipe(finalize(() => {
        this.loading = false;
      }));
    }), takeUntilDestroyed2(this.destroyRef)).subscribe((cards) => {
      this.cards = Array.isArray(cards) ? cards : [];
      this.buildMenu();
    });
    this.buildMenu();
  }
  get hasSingleCard() {
    return this.cards?.length === 1;
  }
  get singleCardData() {
    const c = this.cards?.[0];
    if (!c)
      return { name: "", cardNumber: "" };
    return { name: c.holderName || "Card", cardNumber: String(c.number || "") };
  }
  buildMenu() {
    const items = [];
    if ((this.cards?.length || 0) > 1) {
      items.push({ label: "Manage Cards", badge: this.cards.length, chevron: true, trailingIconUrl: "/assets/trexis/icons/ui-chevron-right.svg", routerLink: ["cards"] });
    }
    items.push(
      // { label: 'Manage Alerts',  badge: 8,  chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' },
      { label: "View Statements", chevron: true, trailingIconUrl: "/assets/trexis/icons/ui-chevron-right.svg" }
    );
    this.menuItems = items;
  }
  onCardMenuClick(evt) {
    console.log("cardMenuClick", evt);
  }
  onAccountMenuItemClicked(item) {
    console.log("accountMenu item", item);
  }
  static \u0275fac = function ManageAccountPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ManageAccountPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i06.\u0275\u0275defineComponent({ type: _ManageAccountPage, selectors: [["trexis-manage-account-page"]], decls: 4, vars: 3, consts: [[1, "flex-col", "items-start", "gap-5", "p-4", "max-w-full"], ["class", "w-full rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)] overflow-hidden bg-surface-0", 4, "ngIf"], [3, "card", "cardMenuItems", "cardMenuClick", 4, "ngIf"], [3, "title", "items", "itemClick", 4, "ngIf"], [1, "w-full", "rounded", "shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)]", "overflow-hidden", "bg-surface-0"], [1, "px-4", "py-4", "flex", "items-center", "justify-between"], [1, "h-5", "w-64", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-5", "w-6", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-px", "bg-gray-200", "mx-3.5"], [1, "h-5", "w-52", "bg-surface-200", "rounded", "animate-pulse"], [3, "cardMenuClick", "card", "cardMenuItems"], [3, "itemClick", "title", "items"]], template: function ManageAccountPage_Template(rf, ctx) {
    if (rf & 1) {
      i06.\u0275\u0275elementStart(0, "div", 0);
      i06.\u0275\u0275template(1, ManageAccountPage_div_1_Template, 8, 0, "div", 1)(2, ManageAccountPage_txb_manage_cards_tools_2_Template, 1, 3, "txb-manage-cards-tools", 2)(3, ManageAccountPage_txb_menu_list_3_Template, 1, 2, "txb-menu-list", 3);
      i06.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i06.\u0275\u0275advance();
      i06.\u0275\u0275property("ngIf", ctx.loading);
      i06.\u0275\u0275advance();
      i06.\u0275\u0275property("ngIf", !ctx.loading && ctx.hasSingleCard);
      i06.\u0275\u0275advance();
      i06.\u0275\u0275property("ngIf", !ctx.loading);
    }
  }, dependencies: [CommonModule6, i13.NgIf, TxbManageCardsToolsComponent, TxbMenuListComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassDebugInfo(ManageAccountPage, { className: "ManageAccountPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/manage-account/manage-account.page.ts", lineNumber: 16 });
})();

// libs/ui/features/accounts-transactions-ui/src/lib/pages/manage-cards/manage-cards.page.ts
import { Component as Component7, ViewEncapsulation as ViewEncapsulation7, inject as inject5, DestroyRef as DestroyRef3 } from "@angular/core";
import { CommonModule as CommonModule7 } from "@angular/common";
import { AccountsTransactionsFacade as AccountsTransactionsFacade5 } from "@trexis/business-accounts-transactions-sdk";
import { ActivatedRoute as ActivatedRoute5 } from "@angular/router";
import { TxbManageCardsToolsComponent as TxbManageCardsToolsComponent2 } from "@trexis/ui-sdk";
import { map as map2, filter as filter2, switchMap as switchMap3 } from "rxjs/operators";
import { takeUntilDestroyed as takeUntilDestroyed3 } from "@angular/core/rxjs-interop";
import * as i07 from "@angular/core";
import * as i14 from "@angular/common";
var _c05 = (a0, a1) => ({ name: a0, cardNumber: a1 });
var _c12 = () => [];
function ManageCardsPage_div_1_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5);
    i07.\u0275\u0275element(3, "div", 6)(4, "div", 7);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275element(5, "div", 8);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275element(6, "div", 9);
    i07.\u0275\u0275elementStart(7, "div", 10);
    i07.\u0275\u0275element(8, "div", 11)(9, "div", 12);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275element(10, "div", 9);
    i07.\u0275\u0275elementStart(11, "div", 10);
    i07.\u0275\u0275element(12, "div", 13)(13, "div", 12);
    i07.\u0275\u0275elementEnd();
    i07.\u0275\u0275element(14, "div", 9);
    i07.\u0275\u0275elementStart(15, "div", 14);
    i07.\u0275\u0275element(16, "div", 15)(17, "div", 7);
    i07.\u0275\u0275elementEnd()();
  }
}
function ManageCardsPage_ng_container_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementContainerStart(0);
    i07.\u0275\u0275element(1, "txb-manage-cards-tools", 17);
    i07.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const c_r1 = ctx.$implicit;
    const i_r2 = ctx.index;
    i07.\u0275\u0275advance();
    i07.\u0275\u0275property("card", i07.\u0275\u0275pureFunction2(4, _c05, c_r1.name, c_r1.cardNumber))("showHeader", i_r2 === 0)("showInternational", false)("cardMenuItems", i07.\u0275\u0275pureFunction0(7, _c12));
  }
}
function ManageCardsPage_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    i07.\u0275\u0275elementContainerStart(0);
    i07.\u0275\u0275template(1, ManageCardsPage_ng_container_2_ng_container_1_Template, 2, 8, "ng-container", 16);
    i07.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i07.\u0275\u0275nextContext();
    i07.\u0275\u0275advance();
    i07.\u0275\u0275property("ngForOf", ctx_r2.vmCards);
  }
}
var ManageCardsPage = class _ManageCardsPage {
  facade = inject5(AccountsTransactionsFacade5);
  route = inject5(ActivatedRoute5);
  destroyRef = inject5(DestroyRef3);
  cards = [];
  vmCards = [];
  loading = true;
  ngOnInit() {
    const param$ = (this.route.parent?.paramMap ?? this.route.paramMap).pipe(map2((pm) => pm.get("acctId")), filter2((id) => !!id));
    param$.pipe(switchMap3((acctId) => this.facade.listAccountCards(acctId)), takeUntilDestroyed3(this.destroyRef)).subscribe((cards) => {
      this.cards = Array.isArray(cards) ? cards : [];
      this.vmCards = this.cards.map((c) => ({
        name: String(c?.holderName || "Card"),
        cardNumber: String(c?.number || "")
      }));
      this.loading = false;
    });
  }
  static \u0275fac = function ManageCardsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ManageCardsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i07.\u0275\u0275defineComponent({ type: _ManageCardsPage, selectors: [["trexis-manage-cards-page"]], decls: 3, vars: 2, consts: [[1, "flex-col", "items-start", "gap-5", "p-4", "max-w-full"], ["class", "w-full rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)] overflow-hidden bg-surface-0 border border-gray-200", 4, "ngIf"], [4, "ngIf"], [1, "w-full", "rounded", "shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)]", "overflow-hidden", "bg-surface-0", "border", "border-gray-200"], [1, "flex", "items-center", "justify-between", "px-3", "py-3"], [1, "flex", "items-center", "gap-2.5", "min-w-0"], [1, "w-[25px]", "h-[25px]", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-40", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-24", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-px", "bg-gray-200", "mx-3.5"], [1, "flex", "items-center", "justify-between", "px-4", "py-3"], [1, "h-4", "w-32", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-5", "w-16", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-56", "bg-surface-200", "rounded", "animate-pulse"], [1, "px-4", "py-2.5"], [1, "h-4", "w-44", "bg-surface-200", "rounded", "animate-pulse", "mb-3"], [4, "ngFor", "ngForOf"], [3, "card", "showHeader", "showInternational", "cardMenuItems"]], template: function ManageCardsPage_Template(rf, ctx) {
    if (rf & 1) {
      i07.\u0275\u0275elementStart(0, "div", 0);
      i07.\u0275\u0275template(1, ManageCardsPage_div_1_Template, 18, 0, "div", 1)(2, ManageCardsPage_ng_container_2_Template, 2, 1, "ng-container", 2);
      i07.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i07.\u0275\u0275advance();
      i07.\u0275\u0275property("ngIf", ctx.loading);
      i07.\u0275\u0275advance();
      i07.\u0275\u0275property("ngIf", !ctx.loading);
    }
  }, dependencies: [CommonModule7, i14.NgForOf, i14.NgIf, TxbManageCardsToolsComponent2], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassDebugInfo(ManageCardsPage, { className: "ManageCardsPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/manage-cards/manage-cards.page.ts", lineNumber: 16 });
})();

// libs/ui/features/accounts-transactions-ui/src/lib/pages/manage-alerts/manage-alerts.page.ts
import { Component as Component8, ViewEncapsulation as ViewEncapsulation8 } from "@angular/core";
import { CommonModule as CommonModule8 } from "@angular/common";
import * as i08 from "@angular/core";
var ManageAlertsPage = class _ManageAlertsPage {
  static \u0275fac = function ManageAlertsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ManageAlertsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i08.\u0275\u0275defineComponent({ type: _ManageAlertsPage, selectors: [["trexis-manage-alerts-page"]], decls: 2, vars: 0, consts: [[1, "text-sm", "text-gray-500"]], template: function ManageAlertsPage_Template(rf, ctx) {
    if (rf & 1) {
      i08.\u0275\u0275elementStart(0, "p", 0);
      i08.\u0275\u0275text(1, "Manage Alerts Page");
      i08.\u0275\u0275elementEnd();
    }
  }, dependencies: [CommonModule8], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i08.\u0275setClassDebugInfo(ManageAlertsPage, { className: "ManageAlertsPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/manage-alerts/manage-alerts.page.ts", lineNumber: 11 });
})();

// libs/ui/features/accounts-transactions-ui/src/lib/pages/account-details/account-details.page.ts
import { Component as Component9, ViewEncapsulation as ViewEncapsulation9, inject as inject6, DestroyRef as DestroyRef4 } from "@angular/core";
import { CommonModule as CommonModule9 } from "@angular/common";
import { TxbKeyValueListComponent, TxbStatsCardComponent, TxbToastService } from "@trexis/ui-sdk";
import { AccountsTransactionsFacade as AccountsTransactionsFacade6 } from "@trexis/business-accounts-transactions-sdk";
import { WorkspaceFacade as WorkspaceFacade3 } from "@trexis/business-workspace-sdk";
import { ActivatedRoute as ActivatedRoute6 } from "@angular/router";
import { from as from2 } from "rxjs";
import { map as map3, filter as filter3, switchMap as switchMap4 } from "rxjs/operators";
import { takeUntilDestroyed as takeUntilDestroyed4 } from "@angular/core/rxjs-interop";
import * as i09 from "@angular/core";
import * as i15 from "@angular/common";
var _c06 = () => ({ title: "Account Details" });
function AccountDetailsPage_div_1_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275elementStart(0, "div", 3);
    i09.\u0275\u0275element(1, "div", 4);
    i09.\u0275\u0275elementStart(2, "div", 5);
    i09.\u0275\u0275element(3, "div", 6);
    i09.\u0275\u0275elementStart(4, "div", 7);
    i09.\u0275\u0275element(5, "div", 8)(6, "div", 9);
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275element(7, "div", 10);
    i09.\u0275\u0275elementStart(8, "div", 7);
    i09.\u0275\u0275element(9, "div", 8)(10, "div", 11);
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275element(11, "div", 10);
    i09.\u0275\u0275elementStart(12, "div", 7);
    i09.\u0275\u0275element(13, "div", 8)(14, "div", 12);
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275element(15, "div", 10);
    i09.\u0275\u0275elementStart(16, "div", 7);
    i09.\u0275\u0275element(17, "div", 8)(18, "div", 13);
    i09.\u0275\u0275elementEnd()();
    i09.\u0275\u0275elementStart(19, "div", 5);
    i09.\u0275\u0275element(20, "div", 6);
    i09.\u0275\u0275elementStart(21, "div", 7);
    i09.\u0275\u0275element(22, "div", 14)(23, "div", 15);
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275element(24, "div", 10);
    i09.\u0275\u0275elementStart(25, "div", 7);
    i09.\u0275\u0275element(26, "div", 16)(27, "div", 17);
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275element(28, "div", 10);
    i09.\u0275\u0275elementStart(29, "div", 7);
    i09.\u0275\u0275element(30, "div", 18)(31, "div", 13);
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275element(32, "div", 10);
    i09.\u0275\u0275elementStart(33, "div", 7);
    i09.\u0275\u0275element(34, "div", 12)(35, "div", 19);
    i09.\u0275\u0275elementEnd()()();
  }
}
function AccountDetailsPage_ng_container_2_txb_stats_card_2_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275element(0, "txb-stats-card", 25);
  }
  if (rf & 2) {
    const ctx_r1 = i09.\u0275\u0275nextContext(2);
    i09.\u0275\u0275property("items", ctx_r1.interestItems);
  }
}
function AccountDetailsPage_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i09.\u0275\u0275getCurrentView();
    i09.\u0275\u0275elementContainerStart(0);
    i09.\u0275\u0275elementStart(1, "txb-keyvalue-list", 20);
    i09.\u0275\u0275listener("edit", function AccountDetailsPage_ng_container_2_Template_txb_keyvalue_list_edit_1_listener($event) {
      i09.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i09.\u0275\u0275nextContext();
      return i09.\u0275\u0275resetView(ctx_r1.onRowAction($event));
    });
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275template(2, AccountDetailsPage_ng_container_2_txb_stats_card_2_Template, 1, 1, "txb-stats-card", 21);
    i09.\u0275\u0275element(3, "txb-stats-card", 22);
    i09.\u0275\u0275elementStart(4, "div", 23)(5, "a", 24);
    i09.\u0275\u0275listener("click", function AccountDetailsPage_ng_container_2_Template_a_click_5_listener($event) {
      i09.\u0275\u0275restoreView(_r1);
      return i09.\u0275\u0275resetView($event.preventDefault());
    });
    i09.\u0275\u0275text(6, "View Statements");
    i09.\u0275\u0275elementEnd()();
    i09.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i09.\u0275\u0275nextContext();
    i09.\u0275\u0275advance();
    i09.\u0275\u0275property("header", i09.\u0275\u0275pureFunction0(4, _c06))("rows", ctx_r1.detailsRows);
    i09.\u0275\u0275advance();
    i09.\u0275\u0275property("ngIf", ctx_r1.hasInterest());
    i09.\u0275\u0275advance();
    i09.\u0275\u0275property("items", ctx_r1.balanceItems);
  }
}
var AccountDetailsPage = class _AccountDetailsPage {
  facade = inject6(AccountsTransactionsFacade6);
  route = inject6(ActivatedRoute6);
  workspace = inject6(WorkspaceFacade3);
  destroyRef = inject6(DestroyRef4);
  toast = inject6(TxbToastService);
  account = null;
  maskedShown = true;
  loading = () => this.facade.loading();
  ngOnInit() {
    const param$ = (this.route.parent?.paramMap ?? this.route.paramMap).pipe(map3((pm) => pm.get("acctId")), filter3((id) => !!id));
    param$.pipe(switchMap4((acctId) => from2(this.workspace.ensureSelected()).pipe(switchMap4((wsId) => this.facade.getAccountDetails(wsId, acctId)))), takeUntilDestroyed4(this.destroyRef)).subscribe((a) => this.account = a);
  }
  onEditField(_field) {
  }
  onRowAction(row) {
    if (!row)
      return;
    if (row.label === "Account Number") {
      this.onToggleMask();
      return;
    }
    if (row.label === "Routing Number") {
      const text = String(this.account?.routingNumber || this.account?.routing?.number || "");
      if (!text)
        return;
      try {
        navigator.clipboard?.writeText(text);
        this.toast.success("Routing Number Copied!");
      } catch {
      }
    }
  }
  onToggleMask() {
    return __async(this, null, function* () {
      if (!this.account)
        return;
      const acctId = this.account.id;
      try {
        const wsId = yield this.workspace.ensureSelected();
        if (this.maskedShown) {
          console.log("[AccountDetails] Unmask click ->", { wsId, acctId });
          this.facade.unmaskAccountNumber(wsId, acctId)?.subscribe({
            next: (res) => {
              console.log("[AccountDetails] Unmask response", res);
              if (res?.number) {
                this.account.number = res.number;
                this.account.maskedNumber = res.number;
                this.maskedShown = false;
              }
            },
            error: (err) => {
              console.error("[AccountDetails] Unmask error", err);
            }
          });
        } else {
          console.log("[AccountDetails] Remask -> refetch details", { wsId, acctId });
          this.facade.getAccountDetails(wsId, acctId).subscribe((a) => {
            this.account = a;
            this.maskedShown = true;
          });
        }
      } catch {
      }
    });
  }
  hasInterest() {
    const a = this.account;
    if (!a)
      return false;
    const rate = Number(a?.creditInterest?.rate ?? a?.loanInterest?.rate ?? NaN);
    const earned = Number(a?.creditInformation?.interestEarnedCM ?? NaN);
    const paid = Number(a?.creditInformation?.interestPaidYTD ?? NaN);
    return Number.isFinite(rate) || Number.isFinite(earned) || Number.isFinite(paid);
  }
  onCardMenuClick(evt) {
    console.log("cardMenuClick", evt);
  }
  onAccountMenuItemClicked(item) {
    console.log("accountMenu item", item);
  }
  // ---- Helpers for template binding (avoid heavy template logic) ----
  get detailsRows() {
    const a = this.account;
    return [
      { label: "Nickname", value: String(a?.title || a?.name || "") },
      { label: "Account Type", value: String(a?.productType || a?.type || "") },
      { label: "Account Number", value: String(a?.maskedNumber || a?.number || ""), editable: true, editIconUrl: this.maskedShown ? "/assets/trexis/icons/ui-visibility.svg" : "/assets/trexis/icons/eye-not.svg" },
      { label: "Routing Number", value: String(a?.routingNumber || ""), editable: true, editIconUrl: "/assets/trexis/icons/ui-copy.svg" }
    ];
  }
  toCurrency(val, code = "USD") {
    const n = Number(val ?? 0);
    try {
      return new Intl.NumberFormat("en-US", { style: "currency", currency: code }).format(n);
    } catch {
      return `$${n.toFixed(2)}`;
    }
  }
  get interestItems() {
    const a = this.account;
    const rate = a?.creditInterest?.rate ?? a?.loanInterest?.rate ?? 0;
    const earned = a?.creditInformation?.interestEarnedCM ?? 0;
    const paid = a?.creditInformation?.interestPaidYTD ?? 0;
    return [
      { label: "Interest Rate", value: `${Number(rate || 0)}%` },
      { label: "Earned this month", value: this.toCurrency(earned) },
      { label: "Paid YTD", value: this.toCurrency(paid) }
    ];
  }
  get balanceItems() {
    const b = this.account?.balances;
    return [
      { label: "Current Posted Balance", value: this.toCurrency(b?.current) },
      { label: "Total Pending Transactions", value: "$ 0.00" },
      { label: "Domestic wire transfers", value: "T6QKKIWT...E2UPA" },
      { label: "Available Balance", value: this.toCurrency(b?.available) }
    ];
  }
  static \u0275fac = function AccountDetailsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountDetailsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i09.\u0275\u0275defineComponent({ type: _AccountDetailsPage, selectors: [["trexis-account-details-page"]], decls: 3, vars: 2, consts: [[1, "flex-col", "items-start", "gap-5", "p-4", "max-w-full"], ["class", "space-y-4", "aria-busy", "true", 4, "ngIf"], [4, "ngIf"], ["aria-busy", "true", 1, "space-y-4"], [1, "h-5", "w-44", "bg-surface-200", "rounded", "animate-pulse"], [1, "rounded", "shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)]", "overflow-hidden", "bg-surface-0", "border", "border-gray-200"], [1, "h-10", "bg-surface-0"], [1, "px-3", "py-3", "flex", "items-center", "justify-between"], [1, "h-4", "w-36", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-60", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-px", "bg-gray-200", "mx-3.5"], [1, "h-4", "w-32", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-44", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-40", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-48", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-24", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-56", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-20", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-64", "bg-surface-200", "rounded", "animate-pulse"], [1, "h-4", "w-28", "bg-surface-200", "rounded", "animate-pulse"], [3, "edit", "header", "rows"], ["title", "Interest", 3, "items", 4, "ngIf"], ["title", "Balance Info", 3, "items"], [1, "flex", "justify-end", "pr-2"], ["href", "#", 1, "text-brand-600", "font-medium", 3, "click"], ["title", "Interest", 3, "items"]], template: function AccountDetailsPage_Template(rf, ctx) {
    if (rf & 1) {
      i09.\u0275\u0275elementStart(0, "div", 0);
      i09.\u0275\u0275template(1, AccountDetailsPage_div_1_Template, 36, 0, "div", 1)(2, AccountDetailsPage_ng_container_2_Template, 7, 5, "ng-container", 2);
      i09.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i09.\u0275\u0275advance();
      i09.\u0275\u0275property("ngIf", ctx.loading() && !ctx.account);
      i09.\u0275\u0275advance();
      i09.\u0275\u0275property("ngIf", !ctx.loading() && ctx.account);
    }
  }, dependencies: [CommonModule9, i15.NgIf, TxbKeyValueListComponent, TxbStatsCardComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i09.\u0275setClassDebugInfo(AccountDetailsPage, { className: "AccountDetailsPage", filePath: "libs/ui/features/accounts-transactions-ui/src/lib/pages/account-details/account-details.page.ts", lineNumber: 20 });
})();

// libs/ui/features/accounts-transactions-ui/src/lib/routes.ts
var accountsTransactionsUiRoutes = [
  {
    path: "",
    component: AccountsShellPage,
    children: [
      { path: "", component: AccountsListPage, data: { title: "Account List", description: "Display accounts list." } },
      {
        path: ":acctId",
        component: AccountSummaryPage,
        children: [
          { path: "transactions", component: TransactionsListPage, data: { title: "Account Transactions", description: "Display account transaction list." } },
          { path: "transactions/:transactionId", component: TransactionDetailsPage },
          { path: "manage", component: ManageAccountPage, data: { title: "Account Manage", description: "Manage account properties." } },
          { path: "manage/cards", component: ManageCardsPage },
          { path: "manage/alerts", component: ManageAlertsPage },
          { path: "details", component: AccountDetailsPage, data: { title: "Account Details", description: "Display account details." } },
          { path: "", pathMatch: "full", redirectTo: "transactions" }
        ]
      },
      { path: "**", redirectTo: "" }
    ]
  }
];
export {
  AccountDetailsPage,
  AccountSummaryPage,
  AccountsListPage,
  AccountsShellPage,
  ManageAccountPage,
  ManageAlertsPage,
  ManageCardsPage,
  TransactionDetailsPage,
  TransactionsListPage,
  accountsTransactionsUiRoutes
};
//# sourceMappingURL=_trexis_ui_features_accounts_transactions_ui.js.map
