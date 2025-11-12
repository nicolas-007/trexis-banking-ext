import {
  __async,
  __spreadValues
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/platform-foundation-error-sdk/fesm2022/trexis-platform-foundation-error-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, signal, computed, Injectable, inject, makeEnvironmentProviders } from "@angular/core";
import { HttpErrorResponse, HttpResponse, HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { EMPTY, throwError, Observable, finalize, of } from "rxjs";
import { catchError, concatMap, tap } from "rxjs/operators";
var UIActionKind;
(function(UIActionKind2) {
  UIActionKind2["DISPLAY_MESSAGE"] = "DISPLAY_MESSAGE";
  UIActionKind2["DISPLAY_ERROR_RETRY"] = "DISPLAY_ERROR_RETRY";
  UIActionKind2["LOGOUT"] = "LOGOUT";
  UIActionKind2["REDIRECT"] = "REDIRECT";
})(UIActionKind || (UIActionKind = {}));
var ERROR_SDK_CONFIG = new InjectionToken("ERROR_SDK_CONFIG");
var ERROR_MESSAGES = new InjectionToken("ERROR_MESSAGES");
var ERROR_TOAST_PORT = new InjectionToken("ERROR_TOAST_PORT");
var ERROR_TELEM_PORT = new InjectionToken("ERROR_TELEM_PORT");
var ERROR_AUTH_PORT = new InjectionToken("ERROR_AUTH_PORT");
var ERROR_NAV_PORT = new InjectionToken("ERROR_NAV_PORT");
var ERROR_TRANSMIT_PORT = new InjectionToken("ERROR_TRANSMIT_PORT");
var ERROR_MFA_STEPUP_PORT = new InjectionToken("ERROR_MFA_STEPUP_PORT");
function replacePlaceholders(template, values) {
  if (!template) return "";
  for (const key of Object.keys(values ?? {})) {
    if (template === `\${${key}}`) return "";
  }
  return Object.entries(values ?? {}).reduce((msg, [k, v]) => {
    const sv = String(v ?? "");
    const esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return msg.replace(new RegExp(`\\$\\{${esc}\\}`, "g"), sv).replace(new RegExp(`{${esc}}`, "g"), sv);
  }, template);
}
function formatFromCatalog(catalog, category, displayCode, metadata) {
  if (!category || !displayCode) return catalog.DEFAULT;
  const node = catalog[category];
  if (node && typeof node === "object" && node[displayCode]) {
    return replacePlaceholders(node[displayCode], metadata ?? {});
  }
  return catalog.DEFAULT;
}
var StepUpStateService = class _StepUpStateService {
  _active = signal(false);
  _phase = signal("idle");
  _opKey = signal(null);
  _attempts = signal(0);
  _error = signal(null);
  active = this._active.asReadonly();
  phase = this._phase.asReadonly();
  opKey = this._opKey.asReadonly();
  attempts = this._attempts.asReadonly();
  error = this._error.asReadonly();
  isVerifying = computed(() => this._phase() === "verifying");
  begin(opKey) {
    this._opKey.set(opKey);
    this._active.set(true);
    this._phase.set("starting");
    this._attempts.set(0);
    this._error.set(null);
  }
  setPhase(p) {
    this._phase.set(p);
  }
  fail(message) {
    this._phase.set("failed");
    this._error.set(message ?? null);
  }
  succeed() {
    this._phase.set("succeeded");
  }
  attempt() {
    this._attempts.set(this._attempts() + 1);
  }
  reset() {
    this._active.set(false);
    this._phase.set("idle");
    this._opKey.set(null);
    this._attempts.set(0);
    this._error.set(null);
  }
  static \u0275fac = function StepUpStateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StepUpStateService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _StepUpStateService,
    factory: _StepUpStateService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(StepUpStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var HttpStatusCode;
(function(HttpStatusCode2) {
  HttpStatusCode2[HttpStatusCode2["FORBIDDEN"] = 403] = "FORBIDDEN";
  HttpStatusCode2[HttpStatusCode2["UNAUTHORIZED"] = 401] = "UNAUTHORIZED";
})(HttpStatusCode || (HttpStatusCode = {}));
var FoundationErrorService = class _FoundationErrorService {
  cfg = inject(ERROR_SDK_CONFIG);
  catalog = inject(ERROR_MESSAGES);
  toast = inject(ERROR_TOAST_PORT);
  telem = inject(ERROR_TELEM_PORT);
  auth = inject(ERROR_AUTH_PORT);
  nav = inject(ERROR_NAV_PORT, {
    optional: true
  });
  mfaStepUp = inject(ERROR_MFA_STEPUP_PORT, {
    optional: true
  });
  stepupState = inject(StepUpStateService);
  suppressErrors = false;
  shownLogoutToast = false;
  bootEndsAt = Date.now() + 5e3;
  // 5s grace after app start
  clearToasts() {
    this.toast.clear();
  }
  handleGraphqlErrors(errors, retryFn, ctx) {
    for (const err of errors ?? []) {
      const ext = err?.extensions ?? {};
      const o = ext.orchestrationErrorResponse || {};
      const category = o.category, displayCode = o.displayCode;
      const uiAction = o.uiAction ?? UIActionKind.DISPLAY_MESSAGE;
      const metadata = o.metadata ?? {};
      const status = ext.httpStatus;
      if (this.isTransmit() && (this.suppressErrors || this.isOnLogoutRoute())) {
        return EMPTY;
      }
      const isLogoutSignal = this.isTransmit() && (status === HttpStatusCode.UNAUTHORIZED || status === 0 || uiAction === UIActionKind.LOGOUT || displayCode === "LOGOUT" || category === "LOGOUT" || metadata?.["forceLogout"] === true || this.shownLogoutToast);
      if (isLogoutSignal) {
        this.logoutOnce();
        return EMPTY;
      }
      if (status === 500) {
        this.showMessage(category, displayCode, metadata, retryFn, uiAction);
        this.telem.logError(err, 2);
        return;
      }
      if (status === HttpStatusCode.FORBIDDEN) {
        return this.handleHttpError(new HttpErrorResponse({
          status
        }), retryFn);
      }
      const maybe$ = this.handleByUiAction(uiAction, category, displayCode, metadata, retryFn, ctx);
      if (maybe$) return maybe$;
      if (!["MFA_REQUIRED", "APPROVAL_REQUIRED", "TERMS_REQUIRED"].includes(displayCode ?? "")) {
        this.telem.logError(err);
      }
    }
  }
  handleHttpError(error, retryFn) {
    const duringBoot = Date.now() < this.bootEndsAt;
    if (duringBoot && (error.status === HttpStatusCode.UNAUTHORIZED || error.status === HttpStatusCode.FORBIDDEN || error.status === 0)) {
      console.log("[ErrorHandler] Suppressing auth error during boot window");
      return throwError(() => error);
    }
    if (this.isTransmit() && (error.status === HttpStatusCode.FORBIDDEN || error.status === HttpStatusCode.UNAUTHORIZED || error.status === 0)) {
      this.logoutOnce();
      return throwError(() => new Error("Logout in progress"));
    }
    if (error.status === HttpStatusCode.FORBIDDEN || error.status === HttpStatusCode.UNAUTHORIZED) {
      this.auth.logout();
      this.toast.error(this.catalog.LOGOUT, {
        life: 5e3
      });
      return throwError(() => new Error("Logout in progress"));
    }
    const gqlErrors = error?.error?.errors;
    if (gqlErrors?.length) {
      const maybe$ = this.handleGraphqlErrors(gqlErrors, retryFn);
      if (maybe$) return maybe$;
    } else {
      const msg = formatFromCatalog(this.catalog, "DEFAULT", "UNKNOWN_ERROR", {});
      this.toast.error(msg, {
        life: 5e3
      });
    }
    return throwError(() => error);
  }
  handleTransmitError(code) {
    const msg = this.pickTransmitMsg(code);
    this.toast.error(msg, {
      life: 5e3
    });
  }
  isTransmit() {
    return String(this.cfg.idpName ?? "").toUpperCase() === "TRANSMIT";
  }
  isOnLogoutRoute() {
    return false;
  }
  startLogoutSuppression(ms = this.cfg.suppressWindowMs ?? 4e3) {
    if (this.suppressErrors) return;
    this.suppressErrors = true;
    setTimeout(() => {
      this.suppressErrors = false;
      this.shownLogoutToast = false;
    }, ms);
  }
  logoutOnce() {
    this.startLogoutSuppression();
    this.auth.logout();
    if (!this.shownLogoutToast) {
      this.shownLogoutToast = true;
      this.toast.error(this.catalog.LOGOUT, {
        life: 5e3,
        sticky: false
      });
    }
  }
  showMessage(category, displayCode, metadata, retryFn, uiAction) {
    const msg = formatFromCatalog(this.catalog, category, displayCode, metadata);
    if (this.isTransmit() && msg === this.catalog.DEFAULT && (this.suppressErrors || this.shownLogoutToast)) {
      return;
    }
    if (uiAction === UIActionKind.DISPLAY_ERROR_RETRY && retryFn) {
      this.toast.error(msg, {
        link: {
          label: "Retry",
          action: () => retryFn()?.subscribe()
        },
        life: 1e4
      });
    } else {
      this.toast.error(msg, {
        life: 5e3
      });
    }
  }
  handleByUiAction(uiAction, category, displayCode, metadata, retryFn, ctx) {
    switch (String(uiAction)) {
      case UIActionKind.DISPLAY_MESSAGE:
        this.showMessage(category, displayCode, metadata, retryFn, uiAction);
        return;
      case UIActionKind.LOGOUT:
        if (this.isTransmit()) this.logoutOnce();
        else {
          this.auth.logout();
          this.toast.error(this.catalog.LOGOUT, {
            life: 5e3
          });
        }
        return EMPTY;
      case UIActionKind.REDIRECT:
        if (displayCode === "MFA_REQUIRED") {
          if (retryFn) {
            if (this.mfaStepUp) {
              return new Observable((sub) => {
                const actionType = this.detectActionType(metadata) || "transaction";
                const existingToken = metadata?.["actionToken"] || sessionStorage.getItem("action_token") || "";
                const opKey = ctx?.opKey ?? "GraphQL";
                this.stepupState.begin(opKey);
                this.stepupState.setPhase("awaiting-method");
                this.mfaStepUp.require(actionType, existingToken).then((newActionToken) => {
                  console.log("[MFA Step-Up Payment] Fresh action token received:", newActionToken);
                  sessionStorage.setItem("action_token", newActionToken);
                  console.log("[MFA Step-Up Payment] Retrying original request with fresh token");
                  console.log("[MFA Step-Up Payment] Calling retryFn to retry with fresh tokens");
                  const retryObs = retryFn();
                  console.log("[MFA Step-Up Payment] retryFn returned observable:", !!retryObs);
                  this.stepupState.setPhase("verifying");
                  retryObs.subscribe({
                    next: (v) => {
                      console.log("[MFA Step-Up Payment] Retry succeeded, emitting to original subscriber:", v);
                      sub.next(v);
                    },
                    error: (e) => {
                      console.error("[MFA Step-Up Payment] Retry failed:", e);
                      this.stepupState.fail(String(e?.message || e) || "Retry failed");
                      sub.error(e);
                    },
                    complete: () => {
                      console.log("[MFA Step-Up Payment] Retry observable completed");
                      this.stepupState.succeed();
                      this.stepupState.reset();
                      sub.complete();
                    }
                  });
                }).catch((e) => {
                  console.error("[MFA] MFA step-up failed:", e);
                  this.stepupState.fail("MFA failed");
                  this.stepupState.reset();
                  this.showMessage(category, displayCode, metadata, retryFn);
                  sub.error(e);
                });
              });
            } else {
              return new Observable((sub) => {
                this.auth.showMFADialog({}).then((res) => {
                  if (res?.success) {
                    retryFn().subscribe({
                      next: (v) => {
                        sub.next(v);
                        sub.complete();
                      },
                      error: (e) => sub.error(e)
                    });
                  } else {
                    this.showMessage(category, displayCode, metadata, retryFn);
                    sub.error(new Error("MFA failed"));
                  }
                });
              });
            }
          } else {
            if (this.mfaStepUp) {
              this.mfaStepUp.require("transaction").catch(() => {
              });
            } else {
              this.auth.showMFADialog({});
            }
            return;
          }
        } else if (displayCode === "TERMS_REQUIRED") {
          if (this.cfg.termsUrl && this.nav) this.nav.go(this.cfg.termsUrl);
          return;
        }
        return;
      case UIActionKind.DISPLAY_ERROR_RETRY:
        this.showMessage(category, displayCode, metadata, retryFn, uiAction);
        return;
      default:
        this.showMessage(category, displayCode, metadata, retryFn);
        return;
    }
  }
  pickTransmitMsg(code) {
    const group = this.catalog["TRANSMIT_SECURITY"];
    if (code.includes(" ")) return code;
    if (group?.[code.toUpperCase()]) return group[code.toUpperCase()];
    return this.catalog.DEFAULT;
  }
  detectActionType(metadata) {
    const opName = metadata?.["operationName"] || metadata?.["operation"];
    if (!opName) return void 0;
    switch (opName) {
      case "ExecutePayment":
      case "SignPayment":
        return "transaction";
      case "createTenantUser":
      case "updateTenantUser":
        return "user_create";
      case "updateUserCardStatus":
      case "unlockCard":
        return "card_unlock";
      default:
        return "transaction";
    }
  }
  static \u0275fac = function FoundationErrorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FoundationErrorService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _FoundationErrorService,
    factory: _FoundationErrorService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(FoundationErrorService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var OperationStateService = class _OperationStateService {
  _counters = signal({});
  anyBusy = computed(() => Object.values(this._counters()).some((v) => (v ?? 0) > 0));
  isBusySignal(key) {
    return computed(() => (this._counters()[key] ?? 0) > 0);
  }
  start(key) {
    const m = __spreadValues({}, this._counters());
    m[key] = (m[key] ?? 0) + 1;
    this._counters.set(m);
  }
  end(key) {
    const m = __spreadValues({}, this._counters());
    const next = Math.max(0, (m[key] ?? 0) - 1);
    if (next === 0) delete m[key];
    else m[key] = next;
    this._counters.set(m);
  }
  withOperation(key, src$) {
    this.start(key);
    return src$.pipe(finalize(() => this.end(key)));
  }
  static \u0275fac = function OperationStateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OperationStateService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _OperationStateService,
    factory: _OperationStateService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(OperationStateService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function makeOpKey(opName, idempotencyKey) {
  return idempotencyKey ? `${opName}:${idempotencyKey}` : opName;
}
var GraphqlErrorInterceptor = class _GraphqlErrorInterceptor {
  errors = inject(FoundationErrorService);
  cfg = inject(ERROR_SDK_CONFIG);
  transmit = inject(ERROR_TRANSMIT_PORT, {
    optional: true
  });
  intercept(req, next) {
    const isGraphql = !!req.body?.query || !!req.body?.operationName;
    const opName = req.body?.operationName;
    const idem = req.body?.variables?.idempotencyKey;
    const opKey = makeOpKey(opName ?? "GraphQL", idem);
    const retryFn = () => {
      const op = req.body?.operationName;
      console.log("[Interceptor] retryFn called for:", op, "IDP:", this.cfg.idpName, "Has transmit:", !!this.transmit);
      if (this.transmit && op) {
        console.log("[Interceptor] Using TRANSMIT retry path for operation:", op);
        return new Observable((subscriber) => {
          const freshActionToken = sessionStorage.getItem("action_token") || "";
          const freshIdToken = sessionStorage.getItem("id_token") || localStorage.getItem("id_token") || "";
          console.log("[Interceptor Payment Retry] Retry with fresh tokens:", {
            action_token: freshActionToken ? freshActionToken.substring(0, 20) + "..." : "none",
            id_token: freshIdToken ? "present" : "none"
          });
          Promise.resolve().then(() => __async(this, null, function* () {
            const baseHeaders = yield this.transmit.getActionHeaders(op, req).catch(() => ({}));
            const finalHeaders = __spreadValues(__spreadValues(__spreadValues({}, baseHeaders), freshActionToken ? {
              "action_token": freshActionToken
            } : {}), freshIdToken ? {
              "x-id-token": freshIdToken
            } : {});
            const idempotencyKey = req.body?.variables?.idempotencyKey;
            if (idempotencyKey) {
              finalHeaders["idempotency-key"] = idempotencyKey;
            }
            console.log("[Interceptor Payment Retry] Final retry headers:", Object.keys(finalHeaders));
            const clone = req.clone({
              setHeaders: finalHeaders
            });
            console.log("[Interceptor Payment Retry] Retrying request:", op);
            next.handle(clone).pipe(catchError((err) => {
              this.errors.clearToasts();
              return this.errors.handleHttpError(err, retryFn);
            })).subscribe({
              next: (e) => subscriber.next(e),
              error: (e) => subscriber.error(e),
              complete: () => subscriber.complete()
            });
          })).catch((e) => subscriber.error(e));
        });
      }
      return next.handle(req.clone()).pipe(catchError((err) => {
        this.errors.clearToasts();
        return this.errors.handleHttpError(err, retryFn);
      }));
    };
    return next.handle(req).pipe(concatMap((event) => {
      if (!isGraphql) return of(event);
      if (event instanceof HttpResponse) {
        const body = event.body;
        console.log("[Interceptor] Response received, has errors:", !!body?.errors?.length, "Operation:", req.body?.operationName);
        if (body?.errors?.length) {
          console.log("[Interceptor] GraphQL errors detected:", body.errors[0]?.extensions?.orchestrationErrorResponse?.displayCode);
          const maybe$ = this.errors.handleGraphqlErrors(body.errors, retryFn, {
            opKey,
            opName,
            idem
          });
          console.log("[Interceptor] handleGraphqlErrors returned:", !!maybe$, "type:", typeof maybe$);
          if (maybe$ && typeof maybe$.subscribe === "function") {
            console.log("[Interceptor] Returning retry observable to replace error response");
            return maybe$;
          }
          console.log("[Interceptor] No retry observable, returning original error response");
          return of(event);
        }
      }
      return of(event);
    }), catchError((error) => {
      console.log("[Interceptor] HTTP error caught:", error);
      return this.errors.handleHttpError(error, retryFn);
    }));
  }
  static \u0275fac = function GraphqlErrorInterceptor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlErrorInterceptor)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlErrorInterceptor,
    factory: _GraphqlErrorInterceptor.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlErrorInterceptor, [{
    type: Injectable
  }], null, null);
})();
var RestErrorInterceptor = class _RestErrorInterceptor {
  errors = inject(FoundationErrorService);
  intercept(req, next) {
    const retryFn = () => next.handle(req.clone()).pipe(tap(() => this.errors.clearToasts()), catchError((err) => this.errors.handleHttpError(err, retryFn)));
    return next.handle(req).pipe(catchError((err) => this.errors.handleHttpError(err, retryFn)));
  }
  static \u0275fac = function RestErrorInterceptor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RestErrorInterceptor)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _RestErrorInterceptor,
    factory: _RestErrorInterceptor.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(RestErrorInterceptor, [{
    type: Injectable
  }], null, null);
})();
var ERROR_DISPLAY_CATALOG = {
  SECURITY: {
    USER_NOT_FOUND: "Unable to locate user information. Please verify your credentials or contact support.",
    NOT_AUTHORIZED: "You don't have permission to perform this action. Please contact your administrator.",
    USER_DISABLED: "This user account has been disabled. Please contact support for assistance."
  },
  SYSTEM: {
    GENERIC_EXCEPTION: "An unexpected system error has occurred. Please try again later.",
    ENCRYPTION_EXCEPTION: "Unable to process your request due to a security issue. Please try again later.",
    DECRYPTION_EXCEPTION: "Unable to process your request due to a security issue. Please try again later."
  },
  INFORMATIONAL: {
    NOT_FOUND: "The requested information could not be found.",
    MISSING_DATA: "Required information is missing. Please fill in all required fields.",
    MISSING_DEFAULT: "Default configuration not found. Please contact support.",
    BAD_DATA: "The provided information is not valid. Please check your inputs and try again.",
    IN_APP_MESSAGING_ONLY_DRAFT_CAN_BE_DELETED: "Only draft messages can be deleted.",
    IN_APP_MESSAGING_MESSAGE_NOT_FOUND: "The message you're looking for couldn't be found.",
    IN_APP_MESSAGING_THREAD_NOT_FOUND: "The message thread couldn't be found.",
    IN_APP_MESSAGING_UPDATE_BAD_REQUEST: "Unable to update sent messages.",
    TRANSFER_CANCELLATION_REJECTED: "Transfer cancellation rejected as payment processing has already started.",
    ENTITLEMENTS_GROUP_NOT_FOUND: "Entitlements group not found",
    DISABLE_ENTITLEMENTS_GROUP_NOT_ENABLED: "Entitlements group is already disabled",
    ENABLE_ENTITLEMENTS_GROUP_NOT_DISABLED: "Entitlements group is already enabled",
    ENTITLEMENTS_GROUP_NAME_ALREADY_IN_USE: "Name provided is already in use. Please choose some other name",
    NO_FUNCTION_DEFINITION_SPECIFIED: "Need to add atleast one function-definition",
    FUNCTION_DEFINITION_NOT_FOUND: "One of the selected function-definition is not present in the system",
    DISALLOWED_PERMISSION_SPECIFIED: "Only add allowed permissions on function-definition",
    ENTITLEMENTS_GROUP_NAME_NOT_PROVIDED: "Name is mandatory parameter",
    ENTITLEMENTS_GROUP_ITEM_TYPES_NOT_PROVIDED: "Item Types is mandatory parameter",
    ENTITLEMENTS_GROUP_ENTITLEMENTS_NOT_PROVIDED: "Need to add atleast one entitlement",
    ENTITLEMENTS_GROUP_EXTERNAL_ID_NOT_PROVIDED: "ExternalId must be provided for updating entitlements-group",
    ENTITLEMENTS_GROUP_NAME_ALREADY_IN_PARENT_USE: "Parent tenant already has entitlements group with same name. Please localize it.",
    ENTITLEMENTS_GROUP_NAME_ALREADY_IN_CHILD_USE: "Child tenant already has enttlements group with same name. Please use that.",
    ENTITLEMENTS_GROUP_UPDATING_ITEM_TYPES_IS_NOT_ALLOWED: "Updating item types is not allowed",
    SAME_EXCHANGE_DEBTOR_AND_CREDITOR: "The 'To' and 'From' accounts cannot be the same.",
    EMAIL_EXISTS_PHONE_MISMATCH: "User aready exist with provided email. Duplicate email not allowed.",
    PHONE_EXISTS_EMAIL_MISMATCH: "User aready exist with provided phone number. Duplicate phone numbers not allowed.",
    PHONE_EMAIL_DIFFERENT_IDENTITIES: "User aready exist with provided phone number. Duplicate phone numbers not allowed."
  },
  BPM: {
    WORKFLOW_IN_PROGRESS: "A workflow is currently in progress. Please try again later."
  },
  CONFIGURATION: {
    TENANT_NOT_CONFIGURED: "System configuration issue. Please contact your administrator."
  },
  FINITE: {
    FINITE_GENERIC_EXCEPTION: "We're having trouble connecting to the financial system. Please try again later."
  },
  RULES: {
    APPROVAL_REQUIRED: "This action requires approval before proceeding.",
    LIMITED: "Transfer failed: The amount exceeds your {frequency} limit. You have exceeded the allowed limit of ${limitThreshold} by ${exceededBy}.",
    LIMITED_AMOUNT: "Transfer failed: The amount exceeds your {frequency} limit. You spent: {consumedAmount} of allowed: {limitAmount} limit value.",
    LIMITED_TRANSACTIONS: "Transfer failed: The transaction count exceeds your {limitTransactionsCount} allowed limit. You have {consumedTransactionsCount} transactions counted.",
    DENY: "This transaction has been declined based on security rules."
  },
  DB: {
    DB_UPDATE_FAILURE: "Unable to save changes to the database. Please try again later."
  },
  NOTIFICATION: {
    NOTIFICATION_ID_INCORRECT: "The notification reference is invalid."
  },
  TRANSMIT_SECURITY: {
    INVALID_INIT_OPTIONS: "The init options object is invalid.",
    NOT_INITIALIZED: "The sdk is not initialized.",
    NO_ACTIVE_JOURNEY: "There is no active Journey.",
    NETWORK_ERROR: "Unable to receive response from the server.",
    CLIENT_RESPONSE_NOT_VALID: "The client response to the Journey is not valid.",
    SERVER_ERROR: "The server returned an unexpected error.",
    INVALID_STATE: "The provided state is not valid for SDK state recovery.",
    INVALID_CREDENTIALS: "The provided credentials are invalid.",
    EXPIRED_OTP_PASSCODE: "The provided OTP passcode is expired.",
    EXPIRED_VALIDATION_PASSCODE: "The provided validation passcode is expired.",
    MAX_RESEND_REACHED: "Max resend attempts reached"
  },
  DEFAULT: "An unexpected error has occurred. Please try again later.",
  LOGOUT: "Your session has expired. Logging out..."
};
var noopToast = {
  error: () => {
  },
  success: () => {
  },
  info: () => {
  },
  clear: () => {
  }
};
var noopTelem = {
  logError: () => {
  },
  logEvent: () => {
  }
};
var noopAuth = {
  logout: () => {
    window?.location?.assign?.("/");
  },
  showMFADialog: () => __async(null, null, function* () {
    return {
      success: false
    };
  })
};
var noopNav = {
  go: (url) => window?.location?.assign?.(url)
};
var noopTransmit = {
  getActionHeaders: () => __async(null, null, function* () {
    return null;
  })
};
function provideErrorSdk(config, messages) {
  const catalog = messages ?? ERROR_DISPLAY_CATALOG;
  const base = [{
    provide: ERROR_SDK_CONFIG,
    useValue: config
  }, {
    provide: ERROR_MESSAGES,
    useValue: catalog
  }, {
    provide: ERROR_TOAST_PORT,
    useValue: noopToast
  }, {
    provide: ERROR_TELEM_PORT,
    useValue: noopTelem
  }, {
    provide: ERROR_AUTH_PORT,
    useValue: noopAuth
  }, {
    provide: ERROR_NAV_PORT,
    useValue: noopNav
  }, {
    provide: ERROR_TRANSMIT_PORT,
    useValue: noopTransmit
  }, {
    provide: HTTP_INTERCEPTORS,
    useClass: GraphqlErrorInterceptor,
    multi: true
  }, {
    provide: HTTP_INTERCEPTORS,
    useClass: RestErrorInterceptor,
    multi: true
  }];
  return makeEnvironmentProviders([provideHttpClient(withInterceptorsFromDi()), ...base]);
}
function withToastBridge(serviceType, adapter) {
  return makeEnvironmentProviders([{
    provide: ERROR_TOAST_PORT,
    deps: [serviceType],
    useFactory: adapter
  }]);
}
function withTelemetryBridge(serviceType, adapter) {
  return makeEnvironmentProviders([{
    provide: ERROR_TELEM_PORT,
    deps: [serviceType],
    useFactory: adapter
  }]);
}
function withAuthBridge(serviceType, adapter) {
  return makeEnvironmentProviders([{
    provide: ERROR_AUTH_PORT,
    deps: [serviceType],
    useFactory: adapter
  }]);
}
function withNavBridge(serviceType, adapter) {
  return makeEnvironmentProviders([{
    provide: ERROR_NAV_PORT,
    deps: [serviceType],
    useFactory: adapter
  }]);
}
function withTransmitBridge(serviceType, adapter) {
  return makeEnvironmentProviders([{
    provide: ERROR_TRANSMIT_PORT,
    deps: [serviceType],
    useFactory: adapter
  }]);
}
function deepMerge(base, patch) {
  const out = Array.isArray(base) ? [...base] : __spreadValues({}, base);
  for (const [k, v] of Object.entries(patch || {})) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      out[k] = deepMerge(out[k] ?? {}, v);
    } else {
      out[k] = v;
    }
  }
  return out;
}
function withErrorMessageOverrides(patch) {
  const merged = deepMerge(ERROR_DISPLAY_CATALOG, patch);
  return makeEnvironmentProviders([{
    provide: ERROR_MESSAGES,
    useValue: merged
  }]);
}
export {
  ERROR_AUTH_PORT,
  ERROR_DISPLAY_CATALOG,
  ERROR_MESSAGES,
  ERROR_MFA_STEPUP_PORT,
  ERROR_NAV_PORT,
  ERROR_SDK_CONFIG,
  ERROR_TELEM_PORT,
  ERROR_TOAST_PORT,
  ERROR_TRANSMIT_PORT,
  FoundationErrorService,
  GraphqlErrorInterceptor,
  OperationStateService,
  RestErrorInterceptor,
  StepUpStateService,
  UIActionKind,
  formatFromCatalog,
  makeOpKey,
  provideErrorSdk,
  replacePlaceholders,
  withAuthBridge,
  withErrorMessageOverrides,
  withNavBridge,
  withTelemetryBridge,
  withToastBridge,
  withTransmitBridge
};
//# sourceMappingURL=_trexis_platform_foundation_error_sdk.791GCbmSBQ-dev.js.map
