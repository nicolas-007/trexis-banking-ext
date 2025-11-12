import "./chunk-IXL2SUOM.js";

// node_modules/@trexis/business-accounts-transactions-sdk/fesm2022/trexis-business-accounts-transactions-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, inject, signal, Injectable, Optional, Inject } from "@angular/core";
import { tap, of, map, throwError, Observable } from "rxjs";
import { ListAccountsGQL, GetAccountDetailsGQL, GetAccountNumberUnmaskGQL, ListAccountTransactionsGQL, ListAccountTransactionsSearchGQL, ListWorkspacesGQL, GetAccountCardsGQL } from "@trexis/platform-api-client-graphql-shared-sdk";
import * as i1 from "@angular/common/http";
import { HttpHeaders } from "@angular/common/http";
var ACCOUNTS_TRANSACTIONS_API = new InjectionToken("ACCOUNTS_TRANSACTIONS_API");
var ACCOUNTS_TRANSACTIONS_CONFIG = new InjectionToken("ACCOUNTS_TRANSACTIONS_CONFIG");
var AccountsTransactionsFacade = class _AccountsTransactionsFacade {
  api = inject(ACCOUNTS_TRANSACTIONS_API);
  cfg = inject(ACCOUNTS_TRANSACTIONS_CONFIG, {
    optional: true
  }) ?? {};
  loading = signal(false);
  nextCursor = signal(null);
  listAccounts(workspaceId) {
    this.loading.set(true);
    return this.api.listAccounts({
      workspaceId
    }).pipe(tap(() => this.loading.set(false)));
  }
  getAccountDetails(workspaceId, accountId) {
    this.loading.set(true);
    return this.api.getAccountDetails({
      workspaceId,
      accountId
    }).pipe(tap(() => this.loading.set(false)));
  }
  unmaskAccountNumber(workspaceId, accountId) {
    return this.api.getAccountNumberUnmask?.({
      workspaceId,
      accountId
    });
  }
  listTransactions(accountId, cursor = null, pageSize) {
    this.loading.set(true);
    const limit = pageSize ?? this.cfg.defaultPageSize ?? 25;
    return this.api.listTransactions({
      accountId,
      cursor,
      pageSize: limit
    }).pipe(tap((page) => {
      this.nextCursor.set(page.nextCursor ?? null);
      this.loading.set(false);
    }));
  }
  searchTransactions(accountId, filters, cursor = null, pageSize) {
    this.loading.set(true);
    const limit = pageSize ?? this.cfg.defaultPageSize ?? 25;
    return this.api.searchTransactions({
      accountId,
      filters,
      cursor,
      pageSize: limit
    }).pipe(tap((page) => {
      this.nextCursor.set(page.nextCursor ?? null);
      this.loading.set(false);
    }));
  }
  exportTransactionsCsv(accountId, filters = []) {
    return this.api.exportTransactionsCsv({
      accountId,
      filters
    });
  }
  // ---- Additional feature helpers
  listWorkspaceContexts() {
    return this.api.listWorkspaceContexts();
  }
  listAccountCards(accountId) {
    return this.api.listAccountCards({
      accountId
    });
  }
  updateUserCardStatus(accountId, cardId, status) {
    return this.api.updateUserCardStatus({
      accountId,
      cardId,
      status
    });
  }
  // ---- Account Summary helpers ----
  getAccountTimeseries(accountId, days) {
    const numberOfDays = days ?? this.cfg.timeseriesDays ?? 30;
    this.loading.set(true);
    return this.api.listAccountTimeseries({
      accountId,
      numberOfDays
    }).pipe(tap(() => this.loading.set(false)));
  }
  computeDisplayedBalance(account, pref) {
    const choice = pref ?? this.cfg.defaultDisplayedBalanceField ?? "available";
    const b = account?.balances;
    if (!b) return 0;
    return choice === "current" ? Number(b.ledger ?? b.available ?? 0) : Number(b.available ?? b.ledger ?? 0);
  }
  buildTimeSeriesDataset(points, opts) {
    const locale = opts?.locale ?? "en-US";
    const order = opts?.order ?? "asc";
    const sorted = [...points].sort((a, b) => (new Date(a.seriesDateTime).getTime() - new Date(b.seriesDateTime).getTime()) * (order === "asc" ? 1 : -1));
    const labels = sorted.map((p) => new Date(p.seriesDateTime).toLocaleDateString(locale, {
      month: "short",
      day: "numeric"
    }));
    const data = sorted.map((p) => p.runningBalance);
    return {
      labels,
      data
    };
  }
  // Alerts CRUD (exposed only if adapter implements them)
  listAccountAlerts(accountId) {
    return this.api.listAccountAlerts?.({
      accountId
    });
  }
  createAccountAlert(accountId, alert) {
    return this.api.createAccountAlert?.({
      accountId,
      alert
    });
  }
  updateAccountAlert(accountId, alertId, alert) {
    return this.api.updateAccountAlert?.({
      accountId,
      alertId,
      alert
    });
  }
  deleteAccountAlert(accountId, alertId) {
    return this.api.deleteAccountAlert?.({
      accountId,
      alertId
    });
  }
  static \u0275fac = function AccountsTransactionsFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountsTransactionsFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _AccountsTransactionsFacade,
    factory: _AccountsTransactionsFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AccountsTransactionsFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG = new InjectionToken("ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG");
var GraphqlAccountsTransactionsApi = class _GraphqlAccountsTransactionsApi {
  http;
  exportCfg;
  listAccountsGQL = inject(ListAccountsGQL, {
    optional: true
  });
  getAccountDetailsGQL = inject(GetAccountDetailsGQL, {
    optional: true
  });
  getAccountNumberUnmaskGQL = inject(GetAccountNumberUnmaskGQL, {
    optional: true
  });
  listAccountTransactionsGQL = inject(ListAccountTransactionsGQL, {
    optional: true
  });
  listAccountTransactionsSearchGQL = inject(ListAccountTransactionsSearchGQL, {
    optional: true
  });
  // No search/export in current codegen; add timeseries
  listWorkspacesGQL = inject(ListWorkspacesGQL, {
    optional: true
  });
  getAccountCardsGQL = inject(GetAccountCardsGQL, {
    optional: true
  });
  // Using null for services not available in generated files
  updateUserCardStatusGQL = null;
  listAccountTimeseriesGQL = null;
  constructor(http, exportCfg) {
    this.http = http;
    this.exportCfg = exportCfg;
  }
  listAccounts(params) {
    const {
      workspaceId
    } = params;
    return this.listAccountsGQL?.fetch({
      workspaceID: workspaceId,
      fieldId: true,
      fieldTitle: true,
      fieldName: true,
      fieldType: true,
      fieldNumber: true,
      fieldDateOpened: true,
      fieldSource: true,
      fieldStatus: true,
      fieldAvailableBalance: true,
      fieldCurrentBalance: true,
      fieldProductId: true,
      fieldProductNumber: true,
      fieldProductType: true,
      fieldProductTypeName: true,
      fieldRoutingNumber: true,
      fieldRoutingType: true
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => {
      const rows = res?.data?.listAccounts ?? res?.data?.accounts ?? [];
      return (Array.isArray(rows) ? rows : []).map((row) => this.mapAccount(row));
    })) ?? of([]);
  }
  getAccountDetails(params) {
    return this.getAccountDetailsGQL?.fetch({
      workspaceID: params.workspaceId,
      accountID: params.accountId
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => this.mapAccount(res?.data?.getAccountDetails))) ?? throwError(() => new Error("Account details service not available"));
  }
  getAccountNumberUnmask(params) {
    const svc = this.getAccountNumberUnmaskGQL;
    if (!svc || typeof svc.fetch !== "function") {
      return throwError(() => new Error("Unmask account service not available"));
    }
    return svc.fetch({
      workspaceID: params.workspaceId,
      accountID: params.accountId,
      masked: false
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => ({
      id: String(res?.data?.getAccountDetails?.id ?? params.accountId),
      number: String(res?.data?.getAccountDetails?.number ?? "")
    })));
  }
  listTransactions(params) {
    const {
      accountId,
      cursor
    } = params;
    const fetchResult = this.listAccountTransactionsGQL?.fetch({
      accountID: accountId,
      cursor,
      fieldTotalItems: true,
      fieldNextCursor: true,
      fieldId: true,
      fieldAccountId: true,
      fieldStatus: true,
      fieldDescription: true,
      fieldExecutedAmount: true,
      fieldRunningBalance: true,
      fieldExecutedCurrencyCode: true,
      fieldDirection: true,
      fieldType: true,
      fieldIconReference: false,
      fieldCreatedDate: true,
      fieldPostedDate: true,
      fieldExecutedDate: true,
      fieldMemo: true,
      fieldMainCategory: true
    }, {
      fetchPolicy: "network-only"
    });
    return fetchResult?.pipe(map((res) => {
      const list = res?.data?.listAccountTransactions ?? res?.data?.listAccountTransactionsSearch ?? res?.data?.searchAccountTransactions ?? res?.data?.transactions;
      const rawItems = list?.items ?? list?.transactions ?? [];
      const items = (Array.isArray(rawItems) ? rawItems : []).map((t) => this.mapTransactionStrict(t));
      const next = list?.nextCursor ?? list?.cursor ?? void 0;
      return {
        items,
        nextCursor: next,
        hasMore: !!next
      };
    })) ?? of({
      items: [],
      nextCursor: void 0,
      hasMore: false
    });
  }
  searchTransactions(params) {
    const {
      accountId,
      filters,
      cursor
    } = params;
    const svc = this.listAccountTransactionsSearchGQL;
    if (!svc) return of({
      items: [],
      nextCursor: void 0,
      hasMore: false
    });
    return svc.fetch({
      accountID: accountId,
      cursor: cursor ?? void 0,
      searchFilters: filters
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => {
      const list = res?.data?.listAccountTransactionsSearch;
      const rawItems = list?.transactions ?? [];
      const items = (Array.isArray(rawItems) ? rawItems : []).map((t) => this.mapTransactionStrict(t));
      const next = list?.nextCursor ?? void 0;
      return {
        items,
        nextCursor: next,
        hasMore: !!next
      };
    }));
  }
  exportTransactionsCsv(params) {
    if (!this.http || !this.exportCfg) {
      return throwError(() => new Error("CSV export is not configured."));
    }
    const {
      baseUrl,
      buildPath,
      headers
    } = this.exportCfg;
    const path = buildPath?.(params.accountId) ?? `account/${params.accountId}/download-transactions`;
    const url = joinUrl(baseUrl, path);
    const hdrs = new HttpHeaders(headers?.({
      accountId: params.accountId
    }) ?? {});
    const body = params.filters ?? [];
    return this.http.post(url, body, {
      headers: hdrs,
      responseType: "blob"
    }).pipe(map((blob) => blob instanceof Blob ? blob : new Blob([blob], {
      type: "text/csv"
    })));
  }
  listWorkspaceContexts() {
    if (!this.listWorkspacesGQL) return new Observable((sub) => {
      sub.next({
        defaultId: null,
        contexts: []
      });
      sub.complete();
    });
    return this.listWorkspacesGQL.fetch({}, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => {
      const ws = res?.data?.listWorkspaces ?? res?.data?.workspaces ?? {};
      const contexts = ws?.contexts ?? [];
      return {
        defaultId: ws?.defaultId ?? null,
        contexts: (Array.isArray(contexts) ? contexts : []).map((c) => ({
          id: this.asString(c.id ?? c.contextId ?? "", ""),
          name: this.asString(c.name ?? null, null),
          contextType: this.asString(c.contextType ?? c.type ?? null, null)
        }))
      };
    }));
  }
  listAccountCards(params) {
    if (!this.getAccountCardsGQL) return new Observable((sub) => {
      sub.next([]);
      sub.complete();
    });
    return this.getAccountCardsGQL.fetch({
      accountId: params.accountId
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => {
      const rows = res?.data?.getAccountCards ?? res?.data?.listAccountCards ?? [];
      return (Array.isArray(rows) ? rows : []).map((r) => ({
        id: this.asString(r.id ?? "", ""),
        number: this.asString(r.number ?? null, null),
        holderName: this.asString(r.holderName ?? null, null),
        name: this.asString(r.name ?? null, null),
        network: this.asString(r.network ?? null, null),
        status: this.asString(r.status ?? null, null),
        attributes: (Array.isArray(r.attributes) ? r.attributes : []).map((a) => ({
          name: this.asString(a?.name ?? "", ""),
          value: a?.value ?? null
        }))
      }));
    }));
  }
  updateUserCardStatus(params) {
    if (!this.updateUserCardStatusGQL) return new Observable((sub) => {
      sub.next({
        success: false
      });
      sub.complete();
    });
    return this.updateUserCardStatusGQL.fetch({
      accountId: params.accountId,
      cardId: params.cardId,
      cardAction: params.status
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => {
      const ok = res?.data?.updateUserCardStatus?.success ?? res?.data?.updateUserCardStatus ?? false;
      return {
        success: !!ok
      };
    }));
  }
  listAccountTimeseries(params) {
    if (!this.listAccountTimeseriesGQL) return new Observable((sub) => {
      sub.next({
        items: [],
        nextCursor: void 0
      });
      sub.complete();
    });
    return this.listAccountTimeseriesGQL.fetch({
      accountID: params.accountId,
      numberOfDays: params.numberOfDays
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => {
      const rows = res?.data?.listAccountTimeseries?.timeseries ?? [];
      return {
        items: (Array.isArray(rows) ? rows : []).filter((r) => r?.runningBalance !== null && r?.runningBalance !== void 0).map((r) => ({
          date: r.seriesDateTime ?? r.date ?? "",
          value: Number(r.runningBalance ?? 0),
          seriesDateTime: r.seriesDateTime ?? r.date ?? "",
          runningBalance: Number(r.runningBalance ?? 0)
        })),
        nextCursor: void 0
      };
    }));
  }
  // --------- mappers (local to adapter; keep models transport-agnostic) ----------
  mapAccount(row) {
    if (!row) return {
      id: "",
      title: void 0,
      productType: void 0,
      balances: void 0,
      maskedNumber: void 0
    };
    return {
      id: this.asString(row.id ?? row.accountID ?? row.accountId ?? "") ?? "",
      title: this.asString(row.title ?? row.name ?? null) ?? void 0,
      productType: this.asString(row.product?.type ?? row.productType ?? row.type ?? null) ?? void 0,
      maskedNumber: this.asString(row.number ?? row.maskedNumber ?? row.numberMasked ?? row.last4 ?? null) ?? void 0,
      routingNumber: this.asString(row.routingnumbers?.[0]?.number ?? row.routingNumber ?? null) ?? void 0,
      creditInterest: row.creditInterest ? {
        rate: this.toNumber(row.creditInterest.rate, null) ?? void 0
      } : void 0,
      loanInterest: row.loanInterest ? {
        rate: this.toNumber(row.loanInterest.rate, null) ?? void 0
      } : void 0,
      creditInformation: row.creditInformation ? {
        interestPaidYTD: this.toNumber(row.creditInformation.interestPaidYTD, null) ?? void 0,
        interestEarnedCM: this.toNumber(row.creditInformation.interestEarnedCM, null) ?? void 0
      } : void 0,
      balances: row.balances ? {
        available: this.toNumber(row.balances.availableBalance ?? row.balances.available, null) ?? void 0,
        current: this.toNumber(row.balances.currentBalance ?? row.balances.current, null) ?? void 0,
        ledger: this.toNumber(row.balances.ledgerBalance ?? row.balances.ledger, null) ?? void 0
      } : void 0
    };
  }
  mapTransactionStrict(t) {
    const status = this.asString(t.status, "")?.toUpperCase();
    const pending = t.pending ?? (status ? status === "PENDING" : false);
    const date = this.asString(t.postedAt ?? t.executedAt ?? t.executedDate ?? t.createdDate ?? null, null) ?? "";
    return {
      id: this.asString(t.id ?? t.transactionId ?? "", ""),
      amount: this.toNumber(t.amount ?? t.executedAmount, 0) ?? 0,
      description: this.asString(t.memo ?? t.description ?? null, null) ?? "",
      date,
      category: this.asString(t.mainCategory ?? t.category ?? null, null) ?? void 0,
      pending,
      runningBalance: this.toNumber(t.runningBalance ?? null, null) ?? void 0,
      currencyCode: this.asString(t.executedCurrencyCode ?? t.currencyCode ?? null, null) ?? void 0,
      status: status ?? void 0,
      direction: this.asString(t.direction ?? null, null) ?? void 0,
      type: this.asString(t.type ?? null, null) ?? void 0
    };
  }
  toNumber(input, fallback = 0) {
    if (input === null || input === void 0) return fallback;
    const n = Number(input);
    return Number.isFinite(n) ? n : fallback;
  }
  asString(input, fallback = null) {
    if (input === null || input === void 0) return fallback;
    try {
      return String(input);
    } catch {
      return fallback;
    }
  }
  static \u0275fac = function GraphqlAccountsTransactionsApi_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlAccountsTransactionsApi)(i0.\u0275\u0275inject(i1.HttpClient, 8), i0.\u0275\u0275inject(ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG, 8));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlAccountsTransactionsApi,
    factory: _GraphqlAccountsTransactionsApi.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlAccountsTransactionsApi, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: i1.HttpClient,
    decorators: [{
      type: Optional
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG]
    }]
  }], null);
})();
function joinUrl(base, path) {
  const a = base.endsWith("/") ? base.slice(0, -1) : base;
  const b = path.startsWith("/") ? path.slice(1) : path;
  return `${a}/${b}`;
}
var __g = globalThis;
__g.__TXB_AT_SDK_LOADED_COUNT = (__g.__TXB_AT_SDK_LOADED_COUNT ?? 0) + 1;
if (!__g.__TXB_AT_TOKEN) {
  __g.__TXB_AT_TOKEN = ACCOUNTS_TRANSACTIONS_API;
  console.log("[AT-SDK] Global token initialized; loadedCount=", __g.__TXB_AT_SDK_LOADED_COUNT);
} else {
  const same = __g.__TXB_AT_TOKEN === ACCOUNTS_TRANSACTIONS_API;
  console.log("[AT-SDK] Token identity match with global:", same, "loadedCount=", __g.__TXB_AT_SDK_LOADED_COUNT);
}
function provideAccountsTransactionsFromGraphql(opts = {}) {
  console.log("[AT-SDK] provideAccountsTransactionsFromGraphql called with config:", opts?.config ?? {});
  const providers = [{
    provide: ACCOUNTS_TRANSACTIONS_CONFIG,
    useValue: opts.config ?? {}
  }, {
    provide: ACCOUNTS_TRANSACTIONS_API,
    useClass: GraphqlAccountsTransactionsApi
  }];
  if (opts.exportHttp) {
    providers.push({
      provide: ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG,
      useValue: opts.exportHttp
    });
  }
  return providers;
}
var provideAccountsTransactionsSdk = provideAccountsTransactionsFromGraphql;
function buildSearchFiltersFromUi(ui, opts) {
  const out = [];
  if (!ui) return out;
  if (truthy(ui.type)) out.push({
    field: "type",
    query: String(ui.type)
  });
  if (truthy(ui.periodType) && /^\d+$/.test(String(ui.periodType))) {
    const days = Number(ui.periodType);
    const {
      fromIso,
      toIso
    } = daysToIsoRange(days);
    out.push({
      field: "fromDate",
      query: fromIso
    });
    out.push({
      field: "toDate",
      query: toIso
    });
  }
  if (truthy(ui.fromDateToDate) && typeof ui.fromDateToDate === "string" && ui.fromDateToDate.includes("-")) {
    const [rawFrom, rawTo] = ui.fromDateToDate.split("-");
    const from = new Date(rawFrom.trim());
    const to = new Date(rawTo.trim());
    out.push({
      field: "fromDate",
      query: startOfDayIso(from)
    });
    out.push({
      field: "toDate",
      query: endOfDayIso(to)
    });
  }
  if (truthy(ui.executedAmount) && typeof ui.executedAmount === "string") {
    const cleaned = stripMoney(ui.executedAmount, opts?.currencySymbol);
    if (cleaned.includes("-")) {
      const [a, b] = cleaned.split("-").map((s) => s.trim());
      const from = Number(a);
      const to = Number(b);
      if (Number.isFinite(from)) out.push({
        field: "fromAmount",
        query: String(from)
      });
      if (Number.isFinite(to)) out.push({
        field: "toAmount",
        query: String(to)
      });
    } else if (cleaned.startsWith(">")) {
      const val = Number(cleaned.slice(1).trim());
      if (Number.isFinite(val)) out.push({
        field: "fromAmount",
        query: String(val)
      });
    } else if (cleaned.startsWith("<")) {
      const val = Number(cleaned.slice(1).trim());
      if (Number.isFinite(val)) out.push({
        field: "toAmount",
        query: String(val)
      });
    }
  }
  if (truthy(ui.checkNumber) && typeof ui.checkNumber === "string") {
    const s = ui.checkNumber.replace(/\s+/g, " ").trim();
    if (s.includes("-")) {
      const [a, b] = s.split("-").map((x) => x.trim());
      if (a) out.push({
        field: "fromCheckNumber",
        query: a
      });
      if (b) out.push({
        field: "toCheckNumber",
        query: b
      });
    } else if (s.startsWith(">") || s.startsWith("<")) {
      out.push({
        field: "checkNumber",
        query: s.slice(1).trim()
      });
    }
  }
  if (truthy(ui.description)) {
    out.push({
      field: "keywords",
      query: String(ui.description).trim()
    });
  }
  return out;
}
function truthy(v) {
  return v !== void 0 && v !== null && v !== "";
}
function stripMoney(s, symbol) {
  let r = s;
  if (symbol) r = r.replace(new RegExp(symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), "");
  return r.replace(/\$/g, "").replace(/,/g, "").trim();
}
function startOfDayIso(d) {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}T00:00:00Z`;
}
function endOfDayIso(d) {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}T23:59:59Z`;
}
function daysToIsoRange(days) {
  const to = /* @__PURE__ */ new Date();
  const from = new Date(to.getTime() - days * 24 * 60 * 60 * 1e3);
  return {
    fromIso: startOfDayIso(from),
    toIso: endOfDayIso(to)
  };
}
export {
  ACCOUNTS_TRANSACTIONS_API,
  ACCOUNTS_TRANSACTIONS_CONFIG,
  ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG,
  AccountsTransactionsFacade,
  buildSearchFiltersFromUi,
  provideAccountsTransactionsFromGraphql,
  provideAccountsTransactionsSdk
};
//# sourceMappingURL=_trexis_business_accounts_transactions_sdk.q2F-DnRdNC-dev.js.map
