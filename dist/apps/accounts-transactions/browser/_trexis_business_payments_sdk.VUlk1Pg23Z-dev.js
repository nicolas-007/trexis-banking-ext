import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/business-payments-sdk/fesm2022/trexis-business-payments-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, inject, signal, computed, Injectable } from "@angular/core";
import { tap, catchError, finalize, BehaviorSubject, combineLatest, map, from, switchMap, of } from "rxjs";
import { GetAchBlackoutDatesAndTimeGQL, SignPaymentGQL, ExecutePaymentGQL, ConsentAchPersonalDisclosuresGQL, GetTenantUserExchangeAccountsGQL, ListExternalAccountsGQL, DeleteTenantUserAccountGQL, GetSsoApplicationDetailsGQL, GetTenantUserExchangesGQL, GetTenantUserExchangesTotalGQL, DeleteTenantUserExchangeGQL, UpdateAccountGQL } from "@trexis/platform-api-client-graphql-shared-sdk";

// node_modules/@trexis/domain-payment-models/fesm2022/trexis-domain-payment-models.mjs
var TransactionTypeEnum;
(function(TransactionTypeEnum2) {
  TransactionTypeEnum2["DEFAULT"] = "DEFAULT";
  TransactionTypeEnum2["TRANSFER"] = "TRANSFER";
  TransactionTypeEnum2["ACHPAYMENT"] = "ACHPAYMENT";
  TransactionTypeEnum2["CARD"] = "CARD";
  TransactionTypeEnum2["CHECKPAYMENT"] = "CHECKPAYMENT";
  TransactionTypeEnum2["CHECKDEPOSIT"] = "CHECKDEPOSIT";
  TransactionTypeEnum2["INTERESTDEPOSIT"] = "INTERESTDEPOSIT";
  TransactionTypeEnum2["ATMWITHDRAWAL"] = "ATMWITHDRAWAL";
  TransactionTypeEnum2["FEE"] = "FEE";
  TransactionTypeEnum2["MERCHANTDEPOSIT"] = "MERCHANTDEPOSIT";
  TransactionTypeEnum2["MOBILEDEPOSIT"] = "MOBILEDEPOSIT";
})(TransactionTypeEnum || (TransactionTypeEnum = {}));
var DirectionFilterEnum;
(function(DirectionFilterEnum2) {
  DirectionFilterEnum2["FROM"] = "FROM";
  DirectionFilterEnum2["TO"] = "TO";
  DirectionFilterEnum2["BOTH"] = "BOTH";
})(DirectionFilterEnum || (DirectionFilterEnum = {}));
var RoutingNumberTypeEnum;
(function(RoutingNumberTypeEnum2) {
  RoutingNumberTypeEnum2["ABA"] = "ABA";
  RoutingNumberTypeEnum2["WIRE"] = "WIRE";
  RoutingNumberTypeEnum2["ACH"] = "ACH";
})(RoutingNumberTypeEnum || (RoutingNumberTypeEnum = {}));
var PaymentNetworkTypeEnum;
(function(PaymentNetworkTypeEnum2) {
  PaymentNetworkTypeEnum2["ACH"] = "ACH";
  PaymentNetworkTypeEnum2["WIRE"] = "WIRE";
  PaymentNetworkTypeEnum2["RTP"] = "RTP";
  PaymentNetworkTypeEnum2["FEDWIRE"] = "FEDWIRE";
})(PaymentNetworkTypeEnum || (PaymentNetworkTypeEnum = {}));
function mapPaymentAccount(gqlAccount) {
  return {
    id: gqlAccount.id || "",
    name: gqlAccount.name,
    title: gqlAccount.title,
    status: gqlAccount.status,
    type: gqlAccount.type,
    number: gqlAccount.number,
    location: gqlAccount.location,
    currencyCode: gqlAccount.currencyCode,
    readOnly: gqlAccount.readOnly || false,
    dateClosed: gqlAccount.dateClosed,
    balances: gqlAccount.balances ? {
      availableBalance: toNumberOrNull(gqlAccount.balances.availableBalance),
      currentBalance: toNumberOrNull(gqlAccount.balances.currentBalance),
      cashBalance: toNumberOrNull(gqlAccount.balances.cashBalance),
      minimumBalance: toNumberOrNull(gqlAccount.balances.minimumBalance),
      outstandingBalance: toNumberOrNull(gqlAccount.balances.outstandingBalance),
      principalBalance: toNumberOrNull(gqlAccount.balances.principalBalance),
      accruedInterest: toNumberOrNull(gqlAccount.balances.accruedInterest),
      investmentBalance: toNumberOrNull(gqlAccount.balances.investmentBalance),
      ledgerBalance: toNumberOrNull(gqlAccount.balances.ledgerBalance),
      originalPrincipal: toNumberOrNull(gqlAccount.balances.originalPrincipal),
      payOffAmount: toNumberOrNull(gqlAccount.balances.payOffAmount)
    } : void 0,
    product: gqlAccount.product ? {
      id: gqlAccount.product.id,
      number: gqlAccount.product.number,
      type: gqlAccount.product.type,
      typeName: gqlAccount.product.typeName,
      subType: gqlAccount.product.subType,
      subTypeName: gqlAccount.product.subTypeName
    } : void 0,
    routingNumbers: gqlAccount.routingnumbers?.map((rn) => ({
      type: rn.type,
      number: rn.number
    })) || gqlAccount.routingNumbers?.map((rn) => ({
      type: rn.type,
      number: rn.number
    })),
    creditInterest: gqlAccount.creditInterest ? {
      rate: toNumberOrUndefined(gqlAccount.creditInterest.rate),
      termsUnit: gqlAccount.creditInterest.termsUnit ?? void 0,
      terms: toNumberOrUndefined(gqlAccount.creditInterest.terms),
      perDiem: toNumberOrUndefined(gqlAccount.creditInterest.perDiem),
      frequency: gqlAccount.creditInterest.frequency ?? void 0,
      interestRateType: gqlAccount.creditInterest.interestRateType ?? void 0
    } : void 0,
    dateOpened: gqlAccount.dateOpened,
    externalAccountCategory: gqlAccount.externalAccountCategory,
    externalAccountType: gqlAccount.externalAccountType
  };
}
function mapAccountsResponse(gqlResponse) {
  const data = gqlResponse?.data?.getTenantUserExchangeAccounts;
  return {
    accounts: (data?.accounts || []).map(mapPaymentAccount),
    direction: data?.direction || ""
  };
}
function mapExternalAccount(gqlAccount) {
  return {
    id: gqlAccount.id || "",
    name: gqlAccount.name || "",
    type: gqlAccount.type || "",
    number: gqlAccount.number || "",
    source: gqlAccount.source || "",
    status: gqlAccount.status || "",
    currencyCode: gqlAccount.currencyCode || "USD",
    nameNumber: gqlAccount.nameNumber,
    idNumber: gqlAccount.idNumber,
    dateClosed: gqlAccount.dateClosed,
    preferences: gqlAccount.preferences?.map((pref) => ({
      name: pref.name,
      value: pref.value
    })),
    paymentNetworks: gqlAccount.PaymentNetworks?.map((network) => ({
      allowTo: network.allowTo || false,
      allowFrom: network.allowFrom || false,
      type: network.type || ""
    }))
  };
}
function mapExternalAccountsList(gqlResponse) {
  const accounts = gqlResponse?.data?.listAccounts || [];
  return accounts.filter(Boolean).map(mapExternalAccount);
}
function mapScheduledPayment(gqlPayment) {
  return {
    id: gqlPayment.id || "",
    type: gqlPayment.type || "",
    paymentType: mapPaymentType(gqlPayment.paymentType),
    amount: toNumberOrZero(gqlPayment.amount),
    executionDate: gqlPayment.executionDate || "",
    status: gqlPayment.status,
    memo: gqlPayment.memo,
    currencyCode: gqlPayment.currencyCode || "USD",
    debtor: {
      id: gqlPayment.debtor?.id || "",
      name: gqlPayment.debtor?.name || "",
      number: gqlPayment.debtor?.number || ""
    },
    creditor: {
      id: gqlPayment.creditor?.id || "",
      name: gqlPayment.creditor?.name || "",
      number: gqlPayment.creditor?.number || ""
    }
  };
}
function mapScheduledPaymentsList(gqlResponse) {
  const exchanges = gqlResponse?.data?.getTenantUserExchanges?.exchanges || [];
  return exchanges.filter(Boolean).map(mapScheduledPayment);
}
function groupScheduledPaymentsByMonth(payments) {
  const groups = /* @__PURE__ */ new Map();
  payments.forEach((payment) => {
    const date = new Date(payment.executionDate);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    if (!groups.has(monthKey)) {
      groups.set(monthKey, []);
    }
    groups.get(monthKey).push(payment);
  });
  return Array.from(groups.entries()).sort(([a], [b]) => b.localeCompare(a)).map(([month, payments2]) => ({
    month,
    payments: payments2.sort((a, b) => new Date(b.executionDate).getTime() - new Date(a.executionDate).getTime())
  }));
}
function mapPaymentSignature(gqlResponse) {
  const data = gqlResponse?.data?.signPayment;
  return {
    digitalSignature: data?.digitalSignature || "",
    idempotencyKey: data?.idempotencyKey || "",
    consentDetails: data?.consentDetails ? {
      consentRequired: data.consentDetails.consentRequired || false,
      disclosureVersion: data.consentDetails.disclosureVersion,
      disclosureContent: data.consentDetails.disclosureContent
    } : void 0
  };
}
function mapPaymentResult(gqlResponse) {
  const data = gqlResponse?.data?.executePayment;
  return {
    exchangeTransactionId: data?.exchangeTransactionId || "",
    success: !!data?.exchangeTransactionId,
    error: gqlResponse?.errors?.[0]?.message
  };
}
function toNumberOrNull(value) {
  if (value === null || value === void 0) return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}
function toNumberOrUndefined(value) {
  if (value === null || value === void 0) return void 0;
  const num = Number(value);
  return Number.isFinite(num) ? num : void 0;
}
function toNumberOrZero(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}
function mapPaymentType(type) {
  switch (type) {
    case "A2A":
      return "Internal Transfer";
    case "ACH":
      return "ACH Transfer";
    case "WIRE":
      return "Wire Transfer";
    default:
      return type || "Transfer";
  }
}

// node_modules/@trexis/business-payments-sdk/fesm2022/trexis-business-payments-sdk.mjs
var PAYMENTS_SDK_CONFIG = new InjectionToken("PAYMENTS_SDK_CONFIG");
var PAYMENTS_AUTH_CONFIG = new InjectionToken("PAYMENTS_AUTH_CONFIG");
var PAYMENT_VALIDATION_CONFIG = new InjectionToken("PAYMENT_VALIDATION_CONFIG");
var PAYMENT_NOTIFICATION_CONFIG = new InjectionToken("PAYMENT_NOTIFICATION_CONFIG");
var PAYMENT_SECURITY_CONFIG = new InjectionToken("PAYMENT_SECURITY_CONFIG");
var PAYMENT_UI_CONFIG = new InjectionToken("PAYMENT_UI_CONFIG");
var PAYMENTS_WORKSPACE_CONFIG = new InjectionToken("PAYMENTS_WORKSPACE_CONFIG");
var PAYMENTS_HTTP_EXPORT_CONFIG = new InjectionToken("PAYMENTS_HTTP_EXPORT_CONFIG");
var SCHEDULED_PAYMENTS_HTTP_EXPORT_CONFIG = new InjectionToken("SCHEDULED_PAYMENTS_HTTP_EXPORT_CONFIG");
var TRANSMIT_SECURITY_CONFIG = new InjectionToken("TRANSMIT_SECURITY_CONFIG");
var ACTION_TOKEN_CONFIG = new InjectionToken("ACTION_TOKEN_CONFIG");
var PAYMENT_UTILITIES_CONFIG = new InjectionToken("PAYMENT_UTILITIES_CONFIG");
var PAYMENTS_API = new InjectionToken("PAYMENTS_API");
var PAYMENT_ACCOUNTS_API = new InjectionToken("PAYMENT_ACCOUNTS_API");
var EXTERNAL_ACCOUNTS_API = new InjectionToken("EXTERNAL_ACCOUNTS_API");
var SCHEDULED_PAYMENTS_API = new InjectionToken("SCHEDULED_PAYMENTS_API");
var ACCOUNT_UPDATES_API = new InjectionToken("ACCOUNT_UPDATES_API");
var TRANSMIT_SECURITY_API = new InjectionToken("TRANSMIT_SECURITY_API");
var PAYMENT_VALIDATION_API = new InjectionToken("PAYMENT_VALIDATION_API");
var PAYMENT_UTILITIES_API = new InjectionToken("PAYMENT_UTILITIES_API");
var PaymentsFacade = class _PaymentsFacade {
  api = inject(PAYMENTS_API);
  config = inject(PAYMENTS_SDK_CONFIG, {
    optional: true
  }) ?? {};
  getAchBlackoutGql = inject(GetAchBlackoutDatesAndTimeGQL);
  _state = signal({
    loading: false
  });
  _transferForm = signal({});
  // Public signals
  state = this._state.asReadonly();
  transferForm = this._transferForm.asReadonly();
  loading = computed(() => this._state().loading);
  error = computed(() => this._state().error);
  canExecute = computed(() => {
    const state = this._state();
    return !state.loading && !!state.signature && !state.result;
  });
  /** Update transfer form data */
  updateTransferForm(updates) {
    this._transferForm.update((current) => __spreadValues(__spreadValues({}, current), updates));
  }
  /** Clear transfer form */
  clearTransferForm() {
    this._transferForm.set({});
    this._state.set({
      loading: false
    });
  }
  /** Convert transfer form to payment request */
  formToPaymentRequest(form) {
    return {
      fromAccount: form.fromAccount.number,
      toAccount: form.toAccount?.number,
      executionDate: form.executionDate,
      paymentType: this.determinePaymentType(form),
      amount: String(form.amount),
      currencyCode: form.currency?.code || this.config.defaultCurrency || "USD",
      memo: form.memo,
      firstName: form.firstName,
      lastName: form.lastName,
      businessName: form.businessName,
      routingNumber: form.routingNumber,
      accountNumber: form.accountNumber,
      accountType: form.accountType,
      accountCategory: form.accountCategory
    };
  }
  /** Determine payment type based on form data */
  determinePaymentType(form) {
    if (form.toAccount?.location === "EXTERNAL") {
      return "ACH_TRANSFER";
    }
    if (form.routingNumber && form.accountNumber) {
      return "ACH_TRANSFER";
    }
    return "INTERNAL_TRANSFER";
  }
  /** Sign payment from current transfer form */
  signPaymentFromForm() {
    const form = this._transferForm();
    if (!this.isFormValid(form)) {
      throw new Error("Transfer form is not valid");
    }
    const request = this.formToPaymentRequest(form);
    return this.signPayment(request);
  }
  /** Sign a payment request */
  signPayment(request) {
    this._state.update((state) => __spreadProps(__spreadValues({}, state), {
      loading: true,
      error: void 0,
      request
    }));
    return this.api.signPayment(request).pipe(tap((signature) => {
      this._state.update((state) => __spreadProps(__spreadValues({}, state), {
        signature,
        loading: false
      }));
    }), catchError((error) => {
      this._state.update((state) => __spreadProps(__spreadValues({}, state), {
        loading: false,
        error: error.message || "Failed to sign payment"
      }));
      throw error;
    }));
  }
  /** Execute the signed payment */
  executePayment() {
    const state = this._state();
    if (!state.request || !state.signature) {
      throw new Error("No signed payment to execute");
    }
    this._state.update((current) => __spreadProps(__spreadValues({}, current), {
      loading: true,
      error: void 0
    }));
    const executionRequest = __spreadValues(__spreadValues({}, state.request), state.signature);
    return this.api.executePayment(executionRequest).pipe(tap((result) => {
      this._state.update((current) => __spreadProps(__spreadValues({}, current), {
        result,
        loading: false
      }));
    }), catchError((error) => {
      this._state.update((current) => __spreadProps(__spreadValues({}, current), {
        loading: false,
        error: error.message || "Failed to execute payment"
      }));
      throw error;
    }));
  }
  /** Set ACH consent for external transfers */
  setAchConsent(consent) {
    return this.api.setAchConsent(consent);
  }
  /** Check if minimum amount requirements are met */
  checkMinimumAmount(amount, paymentType) {
    const minimums = this.config.amountMinimums;
    if (!minimums) return true;
    const minimum = minimums[paymentType] ?? 0;
    return amount >= minimum;
  }
  /** Validate transfer form */
  isFormValid(form) {
    return !!(form.fromAccount?.number && form.amount && form.executionDate && form.currency?.code && (form.toAccount?.number || form.routingNumber && form.accountNumber));
  }
  /** Get payment type display name */
  getPaymentTypeDisplayName(paymentType) {
    switch (paymentType) {
      case "INTERNAL_TRANSFER":
        return "Internal Transfer";
      case "ACH_TRANSFER":
        return "ACH Transfer";
      case "WIRE_TRANSFER":
        return "Wire Transfer";
      default:
        return paymentType;
    }
  }
  /** Load ACH blackout dates and cutoff time from GraphQL */
  getAchBlackoutDates(includeHistorical = false) {
    return this.getAchBlackoutGql.fetch({
      includeHistorical
    }, {
      fetchPolicy: "network-only"
    });
  }
  static \u0275fac = function PaymentsFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentsFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _PaymentsFacade,
    factory: _PaymentsFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(PaymentsFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var PaymentAccountsFacade = class _PaymentAccountsFacade {
  api = inject(PAYMENT_ACCOUNTS_API);
  _loading = signal(false);
  _accounts = signal([]);
  _accountList = signal({
    internalAccounts: [],
    externalAccounts: []
  });
  _error = signal(null);
  // Public signals
  loading = this._loading.asReadonly();
  accounts = this._accounts.asReadonly();
  accountList = this._accountList.asReadonly();
  error = this._error.asReadonly();
  internalAccounts = computed(() => this._accountList().internalAccounts);
  externalAccounts = computed(() => this._accountList().externalAccounts);
  eligibleFromAccounts = computed(() => this._accounts().filter((acc) => !acc.readOnly && acc.balances?.availableBalance && acc.balances.availableBalance > 0));
  eligibleToAccounts = computed(() => this._accounts().filter((acc) => acc.status === "ACTIVE"));
  /** Load transfer accounts with direction filtering */
  loadTransferAccounts(filter) {
    this._loading.set(true);
    this._error.set(null);
    return this.api.getTransferAccounts(filter).pipe(tap((response) => {
      this._accounts.set(response.accounts);
    }), catchError((error) => {
      this._error.set(error.message || "Failed to load accounts");
      throw error;
    }), finalize(() => this._loading.set(false)));
  }
  /** Load all accounts grouped by internal/external.
   *  NOTE: Avoid using this in Move Money; use loadTransferAccounts with directionFilter instead.
   */
  loadAllAccounts(workspaceId) {
    this._loading.set(true);
    this._error.set(null);
    return this.api.getAllAccounts(workspaceId).pipe(tap((accountList) => {
      this._accountList.set(accountList);
      this._accounts.set([...accountList.internalAccounts, ...accountList.externalAccounts]);
    }), catchError((error) => {
      this._error.set(error.message || "Failed to load accounts");
      throw error;
    }), finalize(() => this._loading.set(false)));
  }
  /** Get account by ID */
  getAccountById(accountId) {
    return this._accounts().find((acc) => acc.id === accountId);
  }
  /** Get accounts by type */
  getAccountsByType(type) {
    return this._accounts().filter((acc) => acc.type === type);
  }
  /** Get accounts with minimum balance */
  getAccountsWithMinimumBalance(minimumBalance) {
    return this._accounts().filter((acc) => acc.balances?.availableBalance && acc.balances.availableBalance >= minimumBalance);
  }
  /** Check if account has sufficient balance */
  hasSufficientBalance(accountId, amount) {
    const account = this.getAccountById(accountId);
    if (!account?.balances?.availableBalance) return false;
    return account.balances.availableBalance >= amount;
  }
  /** Get account display name */
  getAccountDisplayName(account) {
    const name = account.name || account.product?.typeName || account.type || "Account";
    const number = account.number ? ` \u2022\u2022\u2022${account.number.slice(-4)}` : "";
    return `${name}${number}`;
  }
  /** Get account balance display */
  getAccountBalanceDisplay(account) {
    const balance = account.balances?.availableBalance ?? account.balances?.currentBalance;
    if (balance === null || balance === void 0) return "N/A";
    const currency = account.currencyCode || "USD";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency
    }).format(balance);
  }
  /** Clear accounts data */
  clearAccounts() {
    this._accounts.set([]);
    this._accountList.set({
      internalAccounts: [],
      externalAccounts: []
    });
    this._error.set(null);
  }
  static \u0275fac = function PaymentAccountsFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentAccountsFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _PaymentAccountsFacade,
    factory: _PaymentAccountsFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(PaymentAccountsFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var ExternalAccountsFacade = class _ExternalAccountsFacade {
  api = inject(EXTERNAL_ACCOUNTS_API);
  _loading = signal(false);
  _accounts = signal([]);
  _ssoDetails = signal(null);
  _error = signal(null);
  // Public signals
  loading = this._loading.asReadonly();
  accounts = this._accounts.asReadonly();
  ssoDetails = this._ssoDetails.asReadonly();
  error = this._error.asReadonly();
  activeAccounts = computed(() => this._accounts().filter((acc) => acc.status === "ACTIVE" || acc.status === "active"));
  groupedAccounts = computed(() => {
    const accounts = this._accounts();
    return this.groupAccountsBySource(accounts);
  });
  accountCount = computed(() => this._accounts().length);
  /** Load external accounts */
  loadExternalAccounts(filter) {
    this._loading.set(true);
    this._error.set(null);
    return this.api.listExternalAccounts(filter).pipe(tap((accounts) => {
      this._accounts.set(accounts);
    }), catchError((error) => {
      this._error.set(error.message || "Failed to load external accounts");
      throw error;
    }), finalize(() => this._loading.set(false)));
  }
  /** Remove an external account */
  removeExternalAccount(accountId) {
    this._loading.set(true);
    this._error.set(null);
    return this.api.removeExternalAccount(accountId).pipe(tap(() => {
      this._accounts.update((accounts) => accounts.filter((acc) => acc.id !== accountId));
    }), catchError((error) => {
      this._error.set(error.message || "Failed to remove external account");
      throw error;
    }), finalize(() => this._loading.set(false)));
  }
  /** Get SSO application details for linking accounts */
  loadSSODetails(workspaceId) {
    this._loading.set(true);
    this._error.set(null);
    return this.api.getSSOApplicationDetails(workspaceId).pipe(tap((details) => {
      this._ssoDetails.set(details);
    }), catchError((error) => {
      this._error.set(error.message || "Failed to load SSO details");
      throw error;
    }), finalize(() => this._loading.set(false)));
  }
  /** Get external account by ID */
  getAccountById(accountId) {
    return this._accounts().find((acc) => acc.id === accountId);
  }
  /** Get accounts by source/bank */
  getAccountsBySource(source) {
    return this._accounts().filter((acc) => acc.source === source);
  }
  /** Group accounts by source/bank */
  groupAccountsBySource(accounts) {
    return accounts.reduce((groups, account) => {
      const source = account.source || "Unknown Bank";
      if (!groups[source]) {
        groups[source] = [];
      }
      groups[source].push(account);
      return groups;
    }, {});
  }
  /** Get account display name */
  getAccountDisplayName(account) {
    if (account.nameNumber) return account.nameNumber;
    const name = account.name || "External Account";
    const number = account.number ? ` \u2022\u2022\u2022${account.number.slice(-4)}` : "";
    return `${name}${number}`;
  }
  /** Get account type display */
  getAccountTypeDisplay(account) {
    const t = account.type ?? "";
    return t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : "Account";
  }
  /** Check if account supports transfers */
  canTransferTo(account) {
    return account.paymentNetworks?.some((network) => network.allowTo) ?? true;
  }
  canTransferFrom(account) {
    return account.paymentNetworks?.some((network) => network.allowFrom) ?? true;
  }
  /** Get unique sources/banks */
  getUniqueSources() {
    const sources = this._accounts().map((acc) => acc.source).filter(Boolean);
    return [...new Set(sources)];
  }
  /** Clear external accounts data */
  clearAccounts() {
    this._accounts.set([]);
    this._ssoDetails.set(null);
    this._error.set(null);
  }
  static \u0275fac = function ExternalAccountsFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ExternalAccountsFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ExternalAccountsFacade,
    factory: _ExternalAccountsFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ExternalAccountsFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var ScheduledPaymentsFacade = class _ScheduledPaymentsFacade {
  api = inject(SCHEDULED_PAYMENTS_API);
  config = inject(PAYMENTS_SDK_CONFIG, {
    optional: true
  }) ?? {};
  _loading = signal(false);
  _payments = signal([]);
  _summary = signal(null);
  _nextCursor = signal(null);
  _hasMore = signal(true);
  _error = signal(null);
  // Public signals
  loading = this._loading.asReadonly();
  payments = this._payments.asReadonly();
  summary = this._summary.asReadonly();
  nextCursor = this._nextCursor.asReadonly();
  hasMore = this._hasMore.asReadonly();
  error = this._error.asReadonly();
  pendingPayments = computed(() => this._payments().filter((payment) => payment.status === "PENDING"));
  completedPayments = computed(() => this._payments().filter((payment) => payment.status === "COMPLETED"));
  groupedPayments = computed(() => groupScheduledPaymentsByMonth(this._payments()));
  totalAmount = computed(() => this._payments().reduce((sum, payment) => sum + payment.amount, 0));
  paymentCount = computed(() => this._payments().length);
  /** Load scheduled payments (first page) */
  loadScheduledPayments(filter) {
    this._loading.set(true);
    this._error.set(null);
    const searchFilter = __spreadProps(__spreadValues({}, filter), {
      cursor: null
    });
    return this.api.listScheduledPayments(searchFilter).pipe(tap((page) => {
      this._payments.set(page.payments);
      this._nextCursor.set(page.nextCursor || null);
      this._hasMore.set(!!page.nextCursor);
    }), catchError((error) => {
      this._error.set(error.message || "Failed to load scheduled payments");
      throw error;
    }), finalize(() => this._loading.set(false)));
  }
  /** Load more scheduled payments (next page) */
  loadMoreScheduledPayments(filter) {
    const cursor = this._nextCursor();
    if (!cursor || this._loading()) {
      throw new Error("No more payments to load or already loading");
    }
    this._loading.set(true);
    this._error.set(null);
    const nextPageFilter = __spreadProps(__spreadValues({}, filter), {
      cursor
    });
    return this.api.listScheduledPayments(nextPageFilter).pipe(tap((page) => {
      this._payments.update((current) => [...current, ...page.payments]);
      this._nextCursor.set(page.nextCursor || null);
      this._hasMore.set(!!page.nextCursor);
    }), catchError((error) => {
      this._error.set(error.message || "Failed to load more payments");
      throw error;
    }), finalize(() => this._loading.set(false)));
  }
  /** Load scheduled payment summary */
  loadSummary(workspaceId) {
    return this.api.getScheduledPaymentSummary(workspaceId).pipe(tap((summary) => {
      this._summary.set(summary);
    }), catchError((error) => {
      this._error.set(error.message || "Failed to load payment summary");
      throw error;
    }));
  }
  /** Cancel a scheduled payment */
  cancelScheduledPayment(paymentId) {
    this._loading.set(true);
    this._error.set(null);
    return this.api.cancelScheduledPayment(paymentId).pipe(tap(() => {
      this._payments.update((payments) => payments.filter((payment) => payment.id !== paymentId));
      this._summary.update((summary) => {
        if (!summary) return summary;
        return __spreadProps(__spreadValues({}, summary), {
          totalCount: summary.totalCount - 1,
          pendingCount: summary.pendingCount - 1
        });
      });
    }), catchError((error) => {
      this._error.set(error.message || "Failed to cancel payment");
      throw error;
    }), finalize(() => this._loading.set(false)));
  }
  /** Get payment by ID */
  getPaymentById(paymentId) {
    return this._payments().find((payment) => payment.id === paymentId);
  }
  /** Get payments by status */
  getPaymentsByStatus(status) {
    return this._payments().filter((payment) => payment.status === status);
  }
  /** Get payments for a specific month */
  getPaymentsForMonth(monthKey) {
    return this._payments().filter((payment) => {
      const date = new Date(payment.executionDate);
      const paymentMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      return paymentMonth === monthKey;
    });
  }
  /** Get upcoming payments (next 30 days) */
  getUpcomingPayments() {
    const now = /* @__PURE__ */ new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1e3);
    return this._payments().filter((payment) => {
      const executionDate = new Date(payment.executionDate);
      return executionDate >= now && executionDate <= thirtyDaysFromNow && payment.status === "PENDING";
    });
  }
  /** Format payment amount */
  formatPaymentAmount(payment) {
    const currency = payment.currencyCode || "USD";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency
    }).format(payment.amount);
  }
  /** Format execution date */
  formatExecutionDate(payment) {
    return new Date(payment.executionDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }
  /** Get payment type display name */
  getPaymentTypeDisplay(payment) {
    return payment.paymentType || "Transfer";
  }
  /** Clear scheduled payments data */
  clearPayments() {
    this._payments.set([]);
    this._summary.set(null);
    this._nextCursor.set(null);
    this._hasMore.set(true);
    this._error.set(null);
  }
  static \u0275fac = function ScheduledPaymentsFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ScheduledPaymentsFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _ScheduledPaymentsFacade,
    factory: _ScheduledPaymentsFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ScheduledPaymentsFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var MoveMoneyFacade = class _MoveMoneyFacade {
  paymentsFacade = inject(PaymentsFacade);
  accountsFacade = inject(PaymentAccountsFacade);
  externalAccountsFacade = inject(ExternalAccountsFacade);
  scheduledPaymentsFacade = inject(ScheduledPaymentsFacade);
  // Optional services
  transmitApi = inject(TRANSMIT_SECURITY_API, {
    optional: true
  });
  validationApi = inject(PAYMENT_VALIDATION_API, {
    optional: true
  });
  utilitiesApi = inject(PAYMENT_UTILITIES_API, {
    optional: true
  });
  accountUpdatesApi = inject(ACCOUNT_UPDATES_API, {
    optional: true
  });
  config = inject(PAYMENTS_SDK_CONFIG, {
    optional: true
  }) ?? {};
  // State
  _currentWorkspaceId = signal(null);
  _actionToken = new BehaviorSubject("");
  // Public signals
  currentWorkspaceId = this._currentWorkspaceId.asReadonly();
  actionToken$ = this._actionToken.asObservable();
  // Computed signals combining all facades
  isLoading = computed(() => this.paymentsFacade.loading() || this.accountsFacade.loading() || this.externalAccountsFacade.loading() || this.scheduledPaymentsFacade.loading());
  hasEligibleAccounts = computed(() => {
    const accounts = this.accountsFacade.accounts();
    return this.validationApi?.validateAccountEligibility(accounts, 2)?.valid ?? accounts.length >= 2;
  });
  allAccounts = computed(() => [...this.accountsFacade.internalAccounts(), ...this.externalAccountsFacade.activeAccounts()]);
  /** Initialize the facade with workspace context */
  initialize(workspaceId) {
    this._currentWorkspaceId.set(workspaceId);
    return combineLatest([this.accountsFacade.loadTransferAccounts({
      workspaceId,
      directionFilter: "TO"
    }), this.externalAccountsFacade.loadExternalAccounts({
      workspaceId,
      masked: false,
      location: "EXTERNAL"
    }), this.scheduledPaymentsFacade.loadSummary(workspaceId)]).pipe(map(([toAccounts, externalAccounts, summary]) => ({
      toAccounts,
      externalAccounts,
      summary
    })));
  }
  /** Execute complete payment flow with Transmit Security integration */
  executeCompletePaymentFlow(transferForm) {
    this.paymentsFacade.updateTransferForm(transferForm);
    if (this.validationApi) {
      const validation = this.validationApi.validatePaymentRequest(transferForm);
      if (!validation.valid) {
        throw new Error(validation.errors?.join(", ") || "Invalid payment request");
      }
    }
    const needsTransmitToken = this.needsTransmitToken(transferForm);
    if (needsTransmitToken && this.transmitApi) {
      return from(this.generateTransmitActionToken("transaction")).pipe(switchMap(() => this.executePaymentWithConsent(transferForm)));
    }
    return this.executePaymentWithConsent(transferForm);
  }
  /** Execute payment with ACH consent handling */
  executePaymentWithConsent(transferForm) {
    const needsConsent = this.needsAchConsent(transferForm);
    if (needsConsent) {
      const consentRequest = {
        externalAccountId: transferForm.toAccount.number,
        accountNumber: transferForm.accountNumber || "",
        routingNumber: transferForm.routingNumber || ""
      };
      return this.paymentsFacade.setAchConsent(consentRequest).pipe(switchMap(() => this.paymentsFacade.signPaymentFromForm()), switchMap(() => this.paymentsFacade.executePayment()));
    }
    return this.paymentsFacade.signPaymentFromForm().pipe(switchMap(() => this.paymentsFacade.executePayment()));
  }
  /** Generate Transmit action token */
  generateTransmitActionToken(actionType) {
    return __async(this, null, function* () {
      if (!this.transmitApi) {
        throw new Error("Transmit Security is not configured");
      }
      try {
        const response = yield this.transmitApi.generateActionToken(actionType, null);
        this._actionToken.next(response.actionToken);
        return response.actionToken;
      } catch (error) {
        console.error("Failed to generate Transmit action token:", error);
        throw error;
      }
    });
  }
  /** Update external account category and type */
  updateExternalAccountCategoryType(accountId, accountCategory, accountType) {
    if (!this.accountUpdatesApi) {
      throw new Error("Account updates API is not configured");
    }
    const request = {
      accountId,
      location: "EXTERNAL",
      accountUpdate: {
        accountCategory,
        accountType
      }
    };
    return this.accountUpdatesApi.updateAccountCategoryType(request);
  }
  /** Format execution date using utilities */
  formatExecutionDate(date, isShiftedTimeZone) {
    if (!this.utilitiesApi) {
      const dateObj = typeof date === "string" ? new Date(date) : date;
      return dateObj.toISOString();
    }
    return this.utilitiesApi.formatExecutionDate(date, isShiftedTimeZone);
  }
  /** Validate routing number */
  validateRoutingNumber(routingNumber) {
    if (!this.validationApi) {
      return routingNumber.length === 9 && /^\d+$/.test(routingNumber);
    }
    return this.validationApi.validateRoutingNumber(routingNumber).valid;
  }
  /** Check if amount exceeds available balance */
  validateAmountAgainstBalance(amount, fromAccountId) {
    const account = this.accountsFacade.getAccountById(fromAccountId);
    if (!account?.balances?.availableBalance) return false;
    if (this.validationApi) {
      return this.validationApi.validateAmount(amount, account.balances.availableBalance).valid;
    }
    return amount <= account.balances.availableBalance;
  }
  /** Get payment type based on transfer form */
  determinePaymentType(transferForm) {
    if (transferForm.toAccount?.location === "EXTERNAL") {
      return "ACH_TRANSFER";
    }
    if (transferForm.routingNumber && transferForm.accountNumber) {
      return "ACH_TRANSFER";
    }
    return "INTERNAL_TRANSFER";
  }
  /** Check if Transmit token is needed */
  needsTransmitToken(transferForm) {
    const paymentType = this.determinePaymentType(transferForm);
    return paymentType === "ACH_TRANSFER" && this.config.auth?.transmitSecurity?.enabled === true;
  }
  /** Check if ACH consent is required */
  needsAchConsent(transferForm) {
    const paymentType = this.determinePaymentType(transferForm);
    return paymentType === "ACH_TRANSFER" && this.config.features?.achConsent === true;
  }
  /** Clear all facade states */
  clearAllStates() {
    this.paymentsFacade.clearTransferForm();
    this.accountsFacade.clearAccounts();
    this.externalAccountsFacade.clearAccounts();
    this.scheduledPaymentsFacade.clearPayments();
    this._actionToken.next("");
  }
  /** Get comprehensive payment summary */
  getPaymentSummary() {
    const workspaceId = this._currentWorkspaceId();
    if (!workspaceId) {
      return of(null);
    }
    return combineLatest([this.accountsFacade.loadTransferAccounts({
      workspaceId,
      directionFilter: "TO"
    }), this.externalAccountsFacade.loadExternalAccounts({
      workspaceId,
      location: "EXTERNAL"
    }), this.scheduledPaymentsFacade.loadSummary(workspaceId)]).pipe(map(([toAccounts, externalAccounts, scheduledSummary]) => ({
      totalInternalAccounts: (toAccounts.accounts || []).filter((acc) => acc.location !== "EXTERNAL").length,
      totalExternalAccounts: externalAccounts.length,
      eligibleAccounts: (toAccounts.accounts || []).filter((acc) => acc.status === "ACTIVE" && !acc.readOnly && (acc.balances?.availableBalance || 0) > 0).length,
      scheduledPayments: scheduledSummary,
      hasEligibleAccounts: this.hasEligibleAccounts()
    })));
  }
  static \u0275fac = function MoveMoneyFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MoveMoneyFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _MoveMoneyFacade,
    factory: _MoveMoneyFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(MoveMoneyFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var GraphqlPaymentsAdapter = class _GraphqlPaymentsAdapter {
  signPaymentGQL = inject(SignPaymentGQL);
  executePaymentGQL = inject(ExecutePaymentGQL);
  consentAchGQL = inject(ConsentAchPersonalDisclosuresGQL);
  signPayment(request) {
    return this.signPaymentGQL.mutate({
      fromAccount: request.fromAccount,
      executionDate: request.executionDate,
      paymentType: request.paymentType,
      amount: String(request.amount),
      currencyCode: request.currencyCode,
      toAccount: request.toAccount,
      firstName: request.firstName,
      lastName: request.lastName,
      businessName: request.businessName,
      routingNumber: request.routingNumber,
      accountNumber: request.accountNumber,
      accountType: request.accountType,
      accountCategory: request.accountCategory,
      memo: request.memo
    }).pipe(map((response) => mapPaymentSignature(response)));
  }
  executePayment(request) {
    return this.executePaymentGQL.mutate({
      digitalSignature: request.digitalSignature,
      idempotencyKey: request.idempotencyKey,
      fromAccount: request.fromAccount,
      executionDate: request.executionDate,
      paymentType: request.paymentType,
      amount: String(request.amount),
      currencyCode: request.currencyCode,
      toAccount: request.toAccount,
      firstName: request.firstName,
      lastName: request.lastName,
      businessName: request.businessName,
      routingNumber: request.routingNumber,
      accountNumber: request.accountNumber,
      accountType: request.accountType,
      accountCategory: request.accountCategory,
      memo: request.memo
    }, {
      // Ensure gateway receives idempotency key in headers as well
      context: {
        headers: {
          "idempotency-key": request.idempotencyKey
        }
      },
      // Allow GraphQL errors to flow in the response body so our HTTP interceptor can handle MFA + retry
      errorPolicy: "all"
    }).pipe(map((response) => mapPaymentResult(response)));
  }
  setAchConsent(consent) {
    return this.consentAchGQL.mutate({
      externalAccountld: consent.externalAccountId,
      accountNumber: consent.accountNumber,
      routingNumber: consent.routingNumber
    }).pipe(map(() => void 0));
  }
  static \u0275fac = function GraphqlPaymentsAdapter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlPaymentsAdapter)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlPaymentsAdapter,
    factory: _GraphqlPaymentsAdapter.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlPaymentsAdapter, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var GraphqlPaymentAccountsAdapter = class _GraphqlPaymentAccountsAdapter {
  getAccountsGQL = inject(GetTenantUserExchangeAccountsGQL);
  getTransferAccounts(filter) {
    return this.getAccountsGQL.fetch({
      workspaceID: filter.workspaceId,
      accountID: filter.accountId,
      directionFilter: filter.directionFilter ?? "TO"
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((response) => mapAccountsResponse(response)));
  }
  getAllAccounts(workspaceId) {
    return this.getAccountsGQL.fetch({
      workspaceID: workspaceId,
      directionFilter: "BOTH"
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((response) => {
      const accountsResponse = mapAccountsResponse(response);
      return {
        internalAccounts: accountsResponse.accounts.filter((acc) => acc.location !== "EXTERNAL"),
        externalAccounts: accountsResponse.accounts.filter((acc) => acc.location === "EXTERNAL")
      };
    }));
  }
  static \u0275fac = function GraphqlPaymentAccountsAdapter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlPaymentAccountsAdapter)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlPaymentAccountsAdapter,
    factory: _GraphqlPaymentAccountsAdapter.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlPaymentAccountsAdapter, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var GraphqlExternalAccountsAdapter = class _GraphqlExternalAccountsAdapter {
  listExternalAccountsGQL = inject(ListExternalAccountsGQL);
  deleteAccountGQL = inject(DeleteTenantUserAccountGQL);
  getSsoDetailsGQL = inject(GetSsoApplicationDetailsGQL);
  listExternalAccounts(filter) {
    return this.listExternalAccountsGQL.fetch({
      workspaceID: filter.workspaceId,
      masked: filter.masked ?? false,
      location: filter.location
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((response) => mapExternalAccountsList(response)));
  }
  removeExternalAccount(accountId) {
    return this.deleteAccountGQL.fetch({
      accountId
    }).pipe(map(() => void 0));
  }
  getSSOApplicationDetails(workspaceId) {
    return this.getSsoDetailsGQL.fetch({
      workspaceID: workspaceId
    }).pipe(map((response) => ({
      url: response?.data?.getSsoApplicationDetails?.ssourl || "",
      applicationId: void 0,
      redirectUrl: void 0
    })));
  }
  static \u0275fac = function GraphqlExternalAccountsAdapter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlExternalAccountsAdapter)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlExternalAccountsAdapter,
    factory: _GraphqlExternalAccountsAdapter.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlExternalAccountsAdapter, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var GraphqlScheduledPaymentsAdapter = class _GraphqlScheduledPaymentsAdapter {
  getScheduledPaymentsGQL = inject(GetTenantUserExchangesGQL);
  getScheduledPaymentsTotalGQL = inject(GetTenantUserExchangesTotalGQL);
  deleteScheduledPaymentGQL = inject(DeleteTenantUserExchangeGQL);
  listScheduledPayments(filter) {
    return this.getScheduledPaymentsGQL.fetch({
      workspaceID: filter.workspaceId,
      limit: filter.limit || 25,
      cursor: filter.cursor
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((response) => {
      const payments = mapScheduledPaymentsList(response);
      const next = response?.data?.getTenantUserExchanges?.nextCursor ?? null;
      return {
        payments,
        items: payments,
        nextCursor: next,
        hasMore: !!next,
        totalCount: response?.data?.getTenantUserExchanges?.totalItems ?? void 0
      };
    }));
  }
  getScheduledPaymentSummary(workspaceId) {
    return this.getScheduledPaymentsTotalGQL.fetch({
      workspaceID: workspaceId,
      limit: 999,
      cursor: null
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((response) => {
      const payments = mapScheduledPaymentsList(response);
      const totalAmount = payments.reduce((sum, payment) => sum + payment.amount, 0);
      const pendingCount = payments.filter((p) => p.status === "PENDING").length;
      const completedCount = payments.filter((p) => p.status === "COMPLETED").length;
      return {
        totalCount: payments.length,
        pendingCount,
        completedCount,
        totalAmount
      };
    }));
  }
  cancelScheduledPayment(paymentId) {
    return this.deleteScheduledPaymentGQL.mutate({
      externalExchangeId: paymentId
    }).pipe(map(() => void 0));
  }
  static \u0275fac = function GraphqlScheduledPaymentsAdapter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlScheduledPaymentsAdapter)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlScheduledPaymentsAdapter,
    factory: _GraphqlScheduledPaymentsAdapter.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlScheduledPaymentsAdapter, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var GraphqlAccountUpdatesAdapter = class _GraphqlAccountUpdatesAdapter {
  updateAccountGQL = inject(UpdateAccountGQL);
  updateAccountCategoryType(request) {
    return this.updateAccountGQL.mutate({
      accountID: request.accountId,
      location: request.location,
      accountUpdate: {
        accountCategory: request.accountUpdate.accountCategory,
        accountType: request.accountUpdate.accountType
      }
    }).pipe(map(() => void 0));
  }
  updateAccountStatus(accountId, status) {
    return this.updateAccountGQL.mutate({
      accountID: accountId,
      accountUpdate: {}
    }).pipe(map(() => void 0));
  }
  updateAccountName(accountId, name) {
    return this.updateAccountGQL.mutate({
      accountID: accountId,
      accountUpdate: {}
    }).pipe(map(() => void 0));
  }
  static \u0275fac = function GraphqlAccountUpdatesAdapter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlAccountUpdatesAdapter)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlAccountUpdatesAdapter,
    factory: _GraphqlAccountUpdatesAdapter.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlAccountUpdatesAdapter, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var TransmitSecurityAdapter = class _TransmitSecurityAdapter {
  config = inject(TRANSMIT_SECURITY_CONFIG, {
    optional: true
  });
  generateActionToken(actionType, data) {
    return __async(this, null, function* () {
      if (!this.config?.enabled || !window.tsPlatform?.drs) {
        throw new Error("Transmit Security is not enabled or not available");
      }
      try {
        const response = yield window.tsPlatform.drs.triggerActionEvent(actionType, data);
        return {
          actionToken: response.actionToken,
          expiresAt: response.expiresAt,
          tokenType: response.tokenType
        };
      } catch (error) {
        console.error("Failed to generate Transmit action token:", error);
        throw error;
      }
    });
  }
  submitClientResponse(type, data) {
    return __async(this, null, function* () {
      if (!this.config?.enabled || !window.tsPlatform?.ido) {
        throw new Error("Transmit Security is not enabled or not available");
      }
      try {
        const response = yield window.tsPlatform.ido.submitClientResponse(type, data);
        return {
          success: true,
          data: response
        };
      } catch (error) {
        console.error("Failed to submit Transmit client response:", error);
        return {
          success: false,
          error: error && error.message || "Unknown error"
        };
      }
    });
  }
  submitClientResponseNull(type) {
    return __async(this, null, function* () {
      return this.submitClientResponse(type);
    });
  }
  triggerActionEvent(type, data) {
    return __async(this, null, function* () {
      if (!this.config?.enabled || !window.tsPlatform?.drs) {
        throw new Error("Transmit Security is not enabled or not available");
      }
      try {
        return yield window.tsPlatform.drs.triggerActionEvent(type, data);
      } catch (error) {
        console.error("Failed to trigger Transmit action event:", error);
        throw error;
      }
    });
  }
  static \u0275fac = function TransmitSecurityAdapter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TransmitSecurityAdapter)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _TransmitSecurityAdapter,
    factory: _TransmitSecurityAdapter.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TransmitSecurityAdapter, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var PaymentValidationAdapter = class _PaymentValidationAdapter {
  config = inject(PAYMENT_VALIDATION_CONFIG, {
    optional: true
  });
  validateRoutingNumber(routingNumber) {
    if (!routingNumber || routingNumber.length !== 9) {
      return {
        valid: false,
        errors: ["Routing number must be exactly 9 digits"]
      };
    }
    const digits = routingNumber.split("").map(Number);
    const checksum = 3 * (digits[0] + digits[3] + digits[6]) + 7 * (digits[1] + digits[4] + digits[7]) + 1 * (digits[2] + digits[5] + digits[8]);
    const isValid = checksum % 10 === 0;
    return {
      valid: isValid,
      errors: isValid ? void 0 : ["Invalid routing number checksum"]
    };
  }
  validateAccountNumber(accountNumber, accountType) {
    if (!accountNumber || accountNumber.trim().length === 0) {
      return {
        valid: false,
        errors: ["Account number is required"]
      };
    }
    const rules = this.config?.rules?.["ACH_TRANSFER"]?.account;
    const minLength = rules?.accountNumberMinLength ?? 4;
    const maxLength = rules?.accountNumberMaxLength ?? 20;
    if (accountNumber.length < minLength) {
      return {
        valid: false,
        errors: [`Account number must be at least ${minLength} characters`]
      };
    }
    if (accountNumber.length > maxLength) {
      return {
        valid: false,
        errors: [`Account number cannot exceed ${maxLength} characters`]
      };
    }
    const validPattern = /^[0-9\-\s]+$/;
    if (!validPattern.test(accountNumber)) {
      return {
        valid: false,
        errors: ["Account number contains invalid characters"]
      };
    }
    return {
      valid: true
    };
  }
  validateAmount(amount, availableBalance, paymentType) {
    if (amount <= 0) {
      return {
        valid: false,
        errors: ["Amount must be greater than zero"]
      };
    }
    const rules = this.config?.rules?.[paymentType]?.amount;
    const min = rules?.min ?? 0.01;
    const max = rules?.max ?? Number.MAX_SAFE_INTEGER;
    if (amount < min) {
      return {
        valid: false,
        errors: [`Amount must be at least $${min}`]
      };
    }
    if (amount > max) {
      return {
        valid: false,
        errors: [`Amount cannot exceed $${max}`]
      };
    }
    if (availableBalance !== void 0 && amount > availableBalance) {
      return {
        valid: false,
        errors: ["Amount exceeds available balance"]
      };
    }
    const precision = rules?.precision ?? 2;
    const decimalPlaces = (amount.toString().split(".")[1] || "").length;
    if (decimalPlaces > precision) {
      return {
        valid: false,
        errors: [`Amount cannot have more than ${precision} decimal places`]
      };
    }
    return {
      valid: true
    };
  }
  validateExecutionDate(date) {
    const executionDate = typeof date === "string" ? new Date(date) : date;
    if (isNaN(executionDate.getTime())) {
      return {
        valid: false,
        errors: ["Invalid execution date"]
      };
    }
    const now = /* @__PURE__ */ new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const execDate = new Date(executionDate.getFullYear(), executionDate.getMonth(), executionDate.getDate());
    if (execDate < today) {
      return {
        valid: false,
        errors: ["Execution date cannot be in the past"]
      };
    }
    const rules = this.config?.rules?.["ACH_TRANSFER"]?.executionDate;
    const minDays = rules?.minDaysFromNow ?? 0;
    const maxDays = rules?.maxDaysFromNow ?? 365;
    const daysDiff = Math.floor((execDate.getTime() - today.getTime()) / (1e3 * 60 * 60 * 24));
    if (daysDiff < minDays) {
      return {
        valid: false,
        errors: [`Execution date must be at least ${minDays} days from now`]
      };
    }
    if (daysDiff > maxDays) {
      return {
        valid: false,
        errors: [`Execution date cannot be more than ${maxDays} days from now`]
      };
    }
    if (rules?.allowWeekends === false) {
      const dayOfWeek = execDate.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        return {
          valid: false,
          errors: ["Weekend execution dates are not allowed"]
        };
      }
    }
    return {
      valid: true
    };
  }
  validatePaymentRequest(request) {
    const errors = [];
    if (!request.fromAccount) errors.push("From account is required");
    if (!request.amount) errors.push("Amount is required");
    if (!request.executionDate) errors.push("Execution date is required");
    if (!request.paymentType) errors.push("Payment type is required");
    if (request.paymentType === "ACH_TRANSFER" && !request.toAccount) {
      if (!request.routingNumber) errors.push("Routing number is required for external transfers");
      if (!request.accountNumber) errors.push("Account number is required for external transfers");
      if (!request.firstName && !request.businessName) {
        errors.push("Recipient name (first name or business name) is required");
      }
    }
    if (request.routingNumber) {
      const routingResult = this.validateRoutingNumber(request.routingNumber);
      if (!routingResult.valid) {
        errors.push(...routingResult.errors || []);
      }
    }
    if (request.accountNumber) {
      const accountResult = this.validateAccountNumber(request.accountNumber, request.accountType);
      if (!accountResult.valid) {
        errors.push(...accountResult.errors || []);
      }
    }
    if (request.amount) {
      const amountResult = this.validateAmount(Number(request.amount), request.availableBalance, request.paymentType);
      if (!amountResult.valid) {
        errors.push(...amountResult.errors || []);
      }
    }
    if (request.executionDate) {
      const dateResult = this.validateExecutionDate(request.executionDate);
      if (!dateResult.valid) {
        errors.push(...dateResult.errors || []);
      }
    }
    return {
      valid: errors.length === 0,
      errors: errors.length > 0 ? errors : void 0
    };
  }
  validateAccountEligibility(accounts, minRequired = 2) {
    const eligibleAccounts = accounts.filter((acc) => acc.status === "ACTIVE" && !acc.readOnly && acc.balances?.availableBalance > 0);
    if (eligibleAccounts.length < minRequired) {
      return {
        valid: false,
        errors: [`You need at least ${minRequired} eligible accounts to complete a transfer`]
      };
    }
    return {
      valid: true
    };
  }
  static \u0275fac = function PaymentValidationAdapter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentValidationAdapter)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _PaymentValidationAdapter,
    factory: _PaymentValidationAdapter.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(PaymentValidationAdapter, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var PaymentUtilitiesAdapter = class _PaymentUtilitiesAdapter {
  config = inject(PAYMENT_UTILITIES_CONFIG, {
    optional: true
  });
  formatExecutionDate(selectedDate, isShiftedTimeZone) {
    if (!selectedDate) {
      return "";
    }
    const parsedDate = typeof selectedDate === "string" ? new Date(selectedDate) : selectedDate;
    if (isNaN(parsedDate.getTime())) {
      console.error("Invalid date provided:", selectedDate);
      return "";
    }
    const today = /* @__PURE__ */ new Date();
    const year = parsedDate.getFullYear();
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const day = String(parsedDate.getDate()).padStart(2, "0");
    const hours = String(today.getHours()).padStart(2, "0");
    const minutes = String(today.getMinutes()).padStart(2, "0");
    const seconds = String(today.getSeconds()).padStart(2, "0");
    const timezoneOffset = -parsedDate.getTimezoneOffset();
    const offsetHours = String(Math.floor(Math.abs(timezoneOffset) / 60)).padStart(2, "0");
    const offsetMinutes = String(Math.abs(timezoneOffset) % 60).padStart(2, "0");
    const offsetSign = timezoneOffset >= 0 ? "+" : "-";
    const todayYear = today.getFullYear();
    const todayMonth = String(today.getMonth() + 1).padStart(2, "0");
    const todayDay = String(today.getDate()).padStart(2, "0");
    const selectedDateFormatted = /* @__PURE__ */ new Date(`${year}-${month}-${day}`);
    const todayFormatted = /* @__PURE__ */ new Date(`${todayYear}-${todayMonth}-${todayDay}`);
    const isFutureDate = selectedDateFormatted > todayFormatted;
    const formattedDate = isShiftedTimeZone || isFutureDate ? `${year}-${month}-${day}` : `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offsetSign}${offsetHours}:${offsetMinutes}`;
    return formattedDate;
  }
  sanitizeAmount(input) {
    if (input === null || input === void 0) {
      return "";
    }
    let sanitized = String(input).replace(/[^0-9.]/g, "");
    sanitized = sanitized.replace(/^0+(?!\.)/, "");
    const parts = sanitized.split(".");
    if (parts.length > 2) {
      sanitized = parts[0] + "." + parts.slice(1).join("");
    }
    return sanitized;
  }
  formatCurrency(amount, currencyCode) {
    const currency = currencyCode || this.config?.currency?.defaultCurrency || "USD";
    const options = {
      style: "currency",
      currency
    };
    if (this.config?.currency?.decimalPlaces !== void 0) {
      options.minimumFractionDigits = this.config.currency.decimalPlaces;
      options.maximumFractionDigits = this.config.currency.decimalPlaces;
    }
    return new Intl.NumberFormat("en-US", options).format(amount);
  }
  formatDate(date, format) {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    if (isNaN(dateObj.getTime())) {
      return "";
    }
    const formatStr = format || "MMM d, y";
    const formatMap = {
      "MMM d, y": {
        year: "numeric",
        month: "short",
        day: "numeric"
      },
      "MM/dd/yyyy": {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      },
      "yyyy-MM-dd": {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }
    };
    const options = formatMap[formatStr] || {
      year: "numeric",
      month: "short",
      day: "numeric"
    };
    return dateObj.toLocaleDateString("en-US", options);
  }
  formatPercentage(value) {
    return new Intl.NumberFormat("en-US", {
      style: "percent",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value / 100);
  }
  maskAccountNumber(accountNumber, showLastDigits) {
    if (!accountNumber) return "";
    const lastDigits = showLastDigits || this.config?.masking?.showLastDigits || 4;
    const maskChar = this.config?.masking?.accountNumberMaskChar || "\u2022";
    if (accountNumber.length <= lastDigits) {
      return accountNumber;
    }
    const masked = maskChar.repeat(accountNumber.length - lastDigits);
    const visible = accountNumber.slice(-lastDigits);
    return masked + visible;
  }
  maskRoutingNumber(routingNumber) {
    if (!routingNumber) return "";
    const maskChar = this.config?.masking?.routingNumberMaskChar || "\u2022";
    if (routingNumber.length <= 4) {
      return routingNumber;
    }
    const first = routingNumber.slice(0, 2);
    const last = routingNumber.slice(-2);
    const masked = maskChar.repeat(routingNumber.length - 4);
    return first + masked + last;
  }
  getDeviceTimezone() {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  getDeviceTime() {
    return /* @__PURE__ */ new Date();
  }
  static \u0275fac = function PaymentUtilitiesAdapter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentUtilitiesAdapter)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _PaymentUtilitiesAdapter,
    factory: _PaymentUtilitiesAdapter.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(PaymentUtilitiesAdapter, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function providePaymentsFromGraphql(config = {}, options) {
  const defaultConfig = __spreadValues({
    defaultCurrency: "USD",
    defaultPageSize: 25,
    amountMinimums: {
      INTERNAL_TRANSFER: 0,
      ACH_TRANSFER: 0,
      WIRE_TRANSFER: 0
    },
    features: {
      externalAccounts: true,
      scheduledPayments: true,
      wireTransfers: false,
      achConsent: true,
      exportPayments: !!options?.paymentsExportHttp,
      recurringPayments: false
    }
  }, config);
  const providers = [{
    provide: PAYMENTS_SDK_CONFIG,
    useValue: defaultConfig
  }, {
    provide: PAYMENTS_API,
    useClass: GraphqlPaymentsAdapter
  }, {
    provide: PAYMENT_ACCOUNTS_API,
    useClass: GraphqlPaymentAccountsAdapter
  }, {
    provide: EXTERNAL_ACCOUNTS_API,
    useClass: GraphqlExternalAccountsAdapter
  }, {
    provide: SCHEDULED_PAYMENTS_API,
    useClass: GraphqlScheduledPaymentsAdapter
  }, {
    provide: ACCOUNT_UPDATES_API,
    useClass: GraphqlAccountUpdatesAdapter
  }, {
    provide: TRANSMIT_SECURITY_API,
    useClass: TransmitSecurityAdapter
  }, {
    provide: PAYMENT_VALIDATION_API,
    useClass: PaymentValidationAdapter
  }, {
    provide: PAYMENT_UTILITIES_API,
    useClass: PaymentUtilitiesAdapter
  }];
  if (options?.paymentsExportHttp) {
    providers.push({
      provide: PAYMENTS_HTTP_EXPORT_CONFIG,
      useValue: options.paymentsExportHttp
    });
  }
  if (options?.scheduledPaymentsExportHttp) {
    providers.push({
      provide: SCHEDULED_PAYMENTS_HTTP_EXPORT_CONFIG,
      useValue: options.scheduledPaymentsExportHttp
    });
  }
  if (config.auth) {
    providers.push({
      provide: PAYMENTS_AUTH_CONFIG,
      useValue: config.auth
    });
    if (config.auth.transmitSecurity) {
      providers.push({
        provide: TRANSMIT_SECURITY_CONFIG,
        useValue: config.auth.transmitSecurity
      });
    }
  }
  if (config.validation) {
    providers.push({
      provide: PAYMENT_VALIDATION_CONFIG,
      useValue: config.validation
    });
  }
  if (config.notifications) {
    providers.push({
      provide: PAYMENT_NOTIFICATION_CONFIG,
      useValue: config.notifications
    });
  }
  if (config.security) {
    providers.push({
      provide: PAYMENT_SECURITY_CONFIG,
      useValue: config.security
    });
  }
  if (config.ui) {
    providers.push({
      provide: PAYMENT_UI_CONFIG,
      useValue: config.ui
    });
  }
  return providers;
}
function providePaymentsOnly(config = {}) {
  return [{
    provide: PAYMENTS_SDK_CONFIG,
    useValue: config
  }, {
    provide: PAYMENTS_API,
    useClass: GraphqlPaymentsAdapter
  }];
}
function providePaymentAccounts(config = {}) {
  return [{
    provide: PAYMENTS_SDK_CONFIG,
    useValue: config
  }, {
    provide: PAYMENT_ACCOUNTS_API,
    useClass: GraphqlPaymentAccountsAdapter
  }];
}
function provideExternalAccounts(config = {}) {
  return [{
    provide: PAYMENTS_SDK_CONFIG,
    useValue: config
  }, {
    provide: EXTERNAL_ACCOUNTS_API,
    useClass: GraphqlExternalAccountsAdapter
  }];
}
function provideScheduledPayments(config = {}) {
  return [{
    provide: PAYMENTS_SDK_CONFIG,
    useValue: config
  }, {
    provide: SCHEDULED_PAYMENTS_API,
    useClass: GraphqlScheduledPaymentsAdapter
  }];
}
export {
  ACCOUNT_UPDATES_API,
  ACTION_TOKEN_CONFIG,
  EXTERNAL_ACCOUNTS_API,
  ExternalAccountsFacade,
  GraphqlAccountUpdatesAdapter,
  GraphqlExternalAccountsAdapter,
  GraphqlPaymentAccountsAdapter,
  GraphqlPaymentsAdapter,
  GraphqlScheduledPaymentsAdapter,
  MoveMoneyFacade,
  PAYMENTS_API,
  PAYMENTS_AUTH_CONFIG,
  PAYMENTS_HTTP_EXPORT_CONFIG,
  PAYMENTS_SDK_CONFIG,
  PAYMENTS_WORKSPACE_CONFIG,
  PAYMENT_ACCOUNTS_API,
  PAYMENT_NOTIFICATION_CONFIG,
  PAYMENT_SECURITY_CONFIG,
  PAYMENT_UI_CONFIG,
  PAYMENT_UTILITIES_API,
  PAYMENT_UTILITIES_CONFIG,
  PAYMENT_VALIDATION_API,
  PAYMENT_VALIDATION_CONFIG,
  PaymentAccountsFacade,
  PaymentUtilitiesAdapter,
  PaymentValidationAdapter,
  PaymentsFacade,
  SCHEDULED_PAYMENTS_API,
  SCHEDULED_PAYMENTS_HTTP_EXPORT_CONFIG,
  ScheduledPaymentsFacade,
  TRANSMIT_SECURITY_API,
  TRANSMIT_SECURITY_CONFIG,
  TransmitSecurityAdapter,
  provideExternalAccounts,
  providePaymentAccounts,
  providePaymentsFromGraphql,
  providePaymentsOnly,
  provideScheduledPayments
};
//# sourceMappingURL=_trexis_business_payments_sdk.VUlk1Pg23Z-dev.js.map
