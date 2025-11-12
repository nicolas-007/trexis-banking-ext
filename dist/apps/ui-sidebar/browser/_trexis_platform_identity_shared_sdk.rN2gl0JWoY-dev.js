import {
  __async,
  __spreadValues
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/platform-identity-shared-sdk/fesm2022/trexis-platform-identity-shared-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, Injectable, inject, signal, makeEnvironmentProviders, APP_INITIALIZER, Component } from "@angular/core";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { OidcSecurityService, PublicEventsService, EventTypes, LogLevel, provideAuth, StsConfigLoader } from "angular-auth-oidc-client";
import { map as map$1, catchError, shareReplay as shareReplay$1, switchMap } from "rxjs/operators";
import { filter, take, shareReplay, firstValueFrom, map, throwError, from } from "rxjs";
import { toObservable } from "@angular/core/rxjs-interop";
import { Router } from "@angular/router";
var AUTH_TOKEN_PROVIDER = new InjectionToken("AUTH_TOKEN_PROVIDER");
var NoopAuthTokenProvider = class _NoopAuthTokenProvider {
  token = "dev-token";
  getAccessToken() {
    return __async(this, null, function* () {
      return this.token;
    });
  }
  getIdToken() {
    return __async(this, null, function* () {
      return this.token;
    });
  }
  onTokenChanged(cb) {
    cb(this.token);
    return () => void 0;
  }
  static \u0275fac = function NoopAuthTokenProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NoopAuthTokenProvider)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _NoopAuthTokenProvider,
    factory: _NoopAuthTokenProvider.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(NoopAuthTokenProvider, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function provideNoopAuthTokenProvider() {
  return {
    provide: AUTH_TOKEN_PROVIDER,
    useExisting: NoopAuthTokenProvider
  };
}
function createPkcePair() {
  return __async(this, null, function* () {
    const rnd = crypto.getRandomValues(new Uint8Array(32));
    const verifier = base64UrlEncode(rnd);
    const challenge = yield toChallenge(verifier);
    return {
      verifier,
      challenge
    };
  });
}
function base64UrlEncode(bytes) {
  let s = btoa(String.fromCharCode(...bytes));
  return s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function toChallenge(verifier) {
  return __async(this, null, function* () {
    const data = new TextEncoder().encode(verifier);
    const digest = yield crypto.subtle.digest("SHA-256", data);
    return base64UrlEncode(new Uint8Array(digest));
  });
}
var CookieSessionService = class _CookieSessionService {
  http = inject(HttpClient);
  TKEY = "trexis.csrfToken";
  EKEY = "trexis.csrfExpiresAt";
  timer;
  set(token, expiresInSec) {
    sessionStorage.setItem(this.TKEY, token);
    sessionStorage.setItem(this.EKEY, String(Date.now() + expiresInSec * 1e3));
  }
  clear() {
    sessionStorage.removeItem(this.TKEY);
    sessionStorage.removeItem(this.EKEY);
    if (this.timer) clearTimeout(this.timer);
  }
  get token() {
    return sessionStorage.getItem(this.TKEY);
  }
  get expiresAt() {
    return Number(sessionStorage.getItem(this.EKEY) || "0");
  }
  get isValid() {
    return !!this.token && Date.now() < this.expiresAt;
  }
  scheduleRefresh(opts) {
    if (!this.token || !this.expiresAt) return;
    if (this.timer) clearTimeout(this.timer);
    const delay = Math.max(0, this.expiresAt - Date.now() - (opts.skewSeconds ?? 30) * 1e3);
    this.timer = setTimeout(() => this.refreshNow(opts), delay);
  }
  refreshNow(opts) {
    return __async(this, null, function* () {
      const csrf = this.token;
      if (!csrf) return;
      const headers = new HttpHeaders({
        [opts.csrfHeaderName]: csrf
      });
      try {
        const res = yield this.http.post(opts.url, {}, {
          withCredentials: true,
          headers
        }).toPromise();
        if (res?.csrfToken && res?.expiresIn) {
          this.set(res.csrfToken, res.expiresIn);
          this.scheduleRefresh(opts);
        } else {
        }
      } catch (e) {
      }
    });
  }
  static \u0275fac = function CookieSessionService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CookieSessionService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _CookieSessionService,
    factory: _CookieSessionService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CookieSessionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var TransmitAuthService = class _TransmitAuthService {
  http = inject(HttpClient);
  config;
  /**
   * Initialize the Transmit SDK with configuration
   * @param config - Transmit configuration object
   */
  initialize(config) {
    this.config = config;
    if (typeof window !== "undefined" && window.tsPlatform) {
      window.tsPlatform.initialize({
        clientId: config.clientId,
        ido: {
          serverPath: config.idoServerPath,
          applicationId: config.applicationId,
          resource: config.resource
        },
        drs: {
          serverPath: config.drsServerPath
        },
        webauthn: {
          serverPath: config.webauthnServerPath
        }
      });
    }
  }
  /**
   * Submit client response with data to Transmit journey
   * @param type - The type of response (e.g., 'password', 'client_input')
   * @param data - The data to submit
   * @returns Promise resolving to journey response
   */
  submitClientResponse(type, data) {
    return __async(this, null, function* () {
      if (typeof window === "undefined" || !window.tsPlatform?.ido) {
        throw new Error("Transmit SDK not initialized");
      }
      return window.tsPlatform.ido.submitClientResponse(type, data);
    });
  }
  /**
   * Submit client response without data to Transmit journey
   * @param type - The type of response
   * @returns Promise resolving to journey response
   */
  submitClientResponseNull(type) {
    return __async(this, null, function* () {
      if (typeof window === "undefined" || !window.tsPlatform?.ido) {
        throw new Error("Transmit SDK not initialized");
      }
      return window.tsPlatform.ido.submitClientResponse(type);
    });
  }
  /**
   * Trigger DRS action event for risk assessment
   * @param type - The action type (e.g., 'login', 'transaction')
   * @param data - The action data
   * @returns Promise resolving to action token response
   */
  triggerActionEvent(type, data) {
    if (typeof window === "undefined" || !window.tsPlatform?.drs) {
      throw new Error("Transmit SDK not initialized");
    }
    return window.tsPlatform.drs.triggerActionEvent(type, data);
  }
  /**
   * Get user information from invitation code
   * @param code - The invitation code
   * @param gatewayUrl - The gateway URL for the enrollment endpoint
   * @returns Observable of the HTTP response
   */
  getUserFromInvitationCode(code, gatewayUrl) {
    const url = `${gatewayUrl}enrollment/accept-invite?inviteCode=${code}`;
    return this.http.post(url, null, {
      responseType: "text"
    });
  }
  // Backward compatibility methods with original naming
  /**
   * @deprecated Use submitClientResponse instead
   */
  submitClientResponseTransmit(type, data) {
    return this.submitClientResponse(type, data);
  }
  /**
   * @deprecated Use submitClientResponseNull instead
   */
  submitClientResponseTransmitNull(type) {
    return this.submitClientResponseNull(type);
  }
  /**
   * @deprecated Use triggerActionEvent instead
   */
  triggerActionEventTransmit(type, data) {
    return this.triggerActionEvent(type, data);
  }
  static \u0275fac = function TransmitAuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TransmitAuthService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _TransmitAuthService,
    factory: _TransmitAuthService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TransmitAuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var IdentityFacade = class _IdentityFacade {
  oidc = inject(OidcSecurityService);
  events = inject(PublicEventsService);
  http = inject(HttpClient);
  session = inject(CookieSessionService);
  transmit = inject(TransmitAuthService);
  activeIdp = "okta";
  transport = "oidc";
  tenant;
  initResolved = false;
  resolve;
  initDone = new Promise((r) => this.resolve = () => {
    if (!this.initResolved) {
      this.initResolved = true;
      r();
    }
  });
  _ready = signal(false);
  _authenticated = signal(false);
  ready = this._ready.asReadonly();
  authenticated = this._authenticated.asReadonly();
  ready$ = toObservable(this.ready);
  authenticated$ = toObservable(this.authenticated);
  constructor() {
    window.__trexis_identity_client__ = this;
    const configuredIdp = window.__trexis_default_idp__;
    if (configuredIdp) {
      this.withIdp(configuredIdp);
    }
    this.events.registerForEvents().pipe(filter((e) => e.type === EventTypes.CheckingAuthFinished || e.type === EventTypes.NewAuthenticationResult), take(1), shareReplay(1)).subscribe(() => {
      this.markInitDone("oidc-events");
    });
    if (this.activeIdp === "transmit") {
      this.initializeTransmitSdk(this.tenant);
      this.markInitDone("transmit-sdk-init");
    }
  }
  /** ---- NEW ---- */
  markInitDone(reason) {
    if (!this.initResolved) {
      this.resolve();
      this._ready.set(true);
      this._authenticated.set(true);
    }
  }
  /** called from APP_INITIALIZER */
  setTenantConfig(cfg) {
    this.tenant = cfg;
    this.transport = this.determineTransport(this.activeIdp);
    if (this.transport === "cookie") {
      this.markInitDone("cookie-transport");
    }
    if (this.activeIdp === "transmit") {
      this.initializeTransmitSdk(cfg);
    }
  }
  withIdp(idp) {
    const prev = this.activeIdp;
    this.activeIdp = idp;
    this.transport = this.determineTransport(idp);
    return this;
  }
  getActiveIdp() {
    return this.activeIdp;
  }
  determineTransport(idp) {
    const cfg = this.tenant?.idps?.[idp];
    if (!cfg) {
      return idp === "entra_cookie" ? "cookie" : "oidc";
    }
    if (cfg.transport === "cookie") return "cookie";
    if (cfg.transport === "oidc") return "oidc";
    if (cfg.session?.transport === "cookie") return "cookie";
    return "oidc";
  }
  currentIdp() {
    return this.activeIdp;
  }
  getActiveTransport() {
    return this.transport;
  }
  getApiBase() {
    return this.tenant?.idps?.[this.activeIdp]?.apiBase;
  }
  getTenantConfigFor(idp) {
    return this.tenant?.idps?.[idp] ?? null;
  }
  // New hybrid interface methods
  apiBase() {
    return this.getApiBase();
  }
  backendAuthBase() {
    return this.getApiBase();
  }
  getCsrfToken() {
    return this.getCsrf();
  }
  setCsrfToken(t) {
    if (t) {
      localStorage.setItem("csrfToken", t);
    } else {
      localStorage.removeItem("csrfToken");
    }
  }
  idpCfg(idp) {
    if (!this.tenant?.idps?.[idp]) throw new Error(`Tenant config missing for ${idp}`);
    return this.tenant.idps[idp];
  }
  /** Cookie login = build Azure authorize URL + PKCE by ourselves */
  cookieLogin(opts) {
    return __async(this, null, function* () {
      const cfg = this.idpCfg("entra_cookie");
      const origin = document.location.origin;
      const redirectUri = (cfg.redirectUri || "").replace("{{origin}}", origin);
      const scope = cfg.scope || "openid profile email offline_access";
      const tenantAuthorize = cfg.issuer.replace(/\/v2\.0\/?$/, "") + "/oauth2/v2.0/authorize";
      const {
        verifier,
        challenge
      } = yield createPkcePair();
      sessionStorage.setItem("pkce_verifier_entra_cookie", verifier);
      const state = crypto.randomUUID().replace(/-/g, "");
      sessionStorage.setItem("state_entra_cookie", state);
      const qp = new URLSearchParams({
        client_id: cfg.clientId,
        response_type: "code",
        redirect_uri: redirectUri,
        scope,
        code_challenge: challenge,
        code_challenge_method: "S256",
        state,
        nonce: crypto.randomUUID().replace(/-/g, "")
      });
      if (opts?.prompt) qp.set("prompt", opts.prompt);
      const url = `${tenantAuthorize}?${qp.toString()}`;
      window.location.assign(url);
    });
  }
  logout() {
    return __async(this, null, function* () {
      this.clearWorkspaceSession();
      if (this.transport === "cookie") {
        const csrf = localStorage.getItem("csrfToken");
        try {
          const apiBase = this.getApiBase();
          if (apiBase) {
            yield firstValueFrom(this.http.post(apiBase + "/auth/logout", null, {
              headers: csrf ? {
                "X-Csrf-Token": csrf
              } : void 0,
              withCredentials: true
            }));
          }
        } catch (e) {
        }
        localStorage.removeItem("csrfToken");
        sessionStorage.removeItem("pkce_verifier_entra_cookie");
        sessionStorage.removeItem("state_entra_cookie");
        return;
      }
      if (this.activeIdp === "transmit") {
        this.clearTransmitAuth();
        return;
      }
      try {
        yield firstValueFrom(this.oidc.logoffAndRevokeTokens(this.activeIdp));
      } catch (e) {
      }
    });
  }
  clearWorkspaceSession() {
    sessionStorage.removeItem("workspaceName");
    sessionStorage.removeItem("workspaceID");
    sessionStorage.removeItem("workspaceSubline");
  }
  /**
   * Clear Transmit authentication data
   */
  clearTransmitAuth() {
    return __async(this, null, function* () {
      const journeyName = this.tenant?.idps?.transmit?.transmitConfig?.logoutJourneyName || "logout";
      const opaqueSid = sessionStorage.getItem("opaque_sid") || "";
      yield this.initializeTransmitJourney(journeyName, {
        additionalParams: {
          "opaque_sid": opaqueSid
        }
      });
      sessionStorage.removeItem("transmit_authenticated");
      sessionStorage.removeItem("token_timestamp");
      const keysToRemove = ["access_token", "opaque_sid", "id_token", "refresh_token", "user_info", "userInfo", "token_type", "expires_in", "scope", "session_expiry", "idle_time_expiry"];
      keysToRemove.forEach((key) => sessionStorage.removeItem(key));
      try {
        sessionStorage.removeItem("transmit");
        window.location.href = "/";
      } catch {
      }
    });
  }
  isAuthenticated() {
    return __async(this, null, function* () {
      if (this.transport === "cookie") {
        if (this.session.isValid) return true;
        return yield this.cookieSessionValid();
      }
      if (this.activeIdp === "transmit") {
        return this.isTransmitAuthenticated();
      }
      return firstValueFrom(this.oidc.isAuthenticated(this.activeIdp));
    });
  }
  /**
   * Check if user is authenticated via Transmit
   */
  isTransmitAuthenticated() {
    const transmitAuth = sessionStorage.getItem("transmit_authenticated");
    if (transmitAuth !== "true") {
      return false;
    }
    const accessToken = sessionStorage.getItem("access_token");
    if (!accessToken) {
      localStorage.removeItem("transmit_authenticated");
      return false;
    }
    const expiresIn = sessionStorage.getItem("expires_in");
    const tokenTimestamp = sessionStorage.getItem("token_timestamp");
    if (expiresIn && tokenTimestamp) {
      const now = Date.now();
      const tokenTime = parseInt(tokenTimestamp, 10);
      const expiryTime = tokenTime + parseInt(expiresIn, 10) * 1e3;
      if (now >= expiryTime) {
        this.clearTransmitAuth();
        return false;
      }
    }
    return true;
  }
  getAccessToken() {
    return __async(this, null, function* () {
      if (this.transport === "cookie") return null;
      if (this.activeIdp === "transmit") {
        return sessionStorage.getItem("access_token");
      }
      try {
        return yield firstValueFrom(this.oidc.getAccessToken(this.activeIdp));
      } catch {
        return null;
      }
    });
  }
  getIdToken() {
    return __async(this, null, function* () {
      if (this.transport === "cookie") return null;
      if (this.activeIdp === "transmit") {
        return sessionStorage.getItem("id_token");
      }
      try {
        return yield firstValueFrom(this.oidc.getIdToken(this.activeIdp));
      } catch {
        return null;
      }
    });
  }
  getUser() {
    return __async(this, null, function* () {
      if (this.transport === "cookie") return null;
      if (this.activeIdp === "transmit") {
        const userStr = sessionStorage.getItem("user_info") || sessionStorage.getItem("userInfo");
        if (userStr) {
          try {
            return JSON.parse(userStr);
          } catch {
            return null;
          }
        }
        return null;
      }
      return firstValueFrom(this.oidc.getUserData(this.activeIdp).pipe(map((u) => u ?? null)));
    });
  }
  /** Validate/refresh cookie session */
  cookieSessionValid() {
    return __async(this, null, function* () {
      try {
        const apiBase = this.getApiBase();
        if (!apiBase) return false;
        if (this.session.isValid) return true;
        const csrf = localStorage.getItem("csrfToken");
        if (!csrf) return false;
        yield firstValueFrom(this.http.post(apiBase + "/auth/refresh", null, {
          headers: {
            "X-Csrf-Token": csrf
          },
          withCredentials: true
        }));
        return true;
      } catch {
        return false;
      }
    });
  }
  onAuthStateChanged(cb) {
    const sub = this.events.registerForEvents().subscribe((e) => __async(this, null, function* () {
      if (e.type === EventTypes.NewAuthenticationResult || e.type === EventTypes.TokenExpired || e.type === EventTypes.IdTokenExpired) cb({
        idp: this.activeIdp,
        authenticated: yield this.isAuthenticated()
      });
    }));
    return () => sub.unsubscribe();
  }
  // Legacy methods for backward compatibility
  storeCsrf(token, expiresInSec) {
    localStorage.setItem("csrfToken", token);
  }
  getCsrf() {
    return localStorage.getItem("csrfToken");
  }
  clearLocalTokens() {
  }
  startCookieRefreshTimer() {
  }
  // Transmit-specific methods implementation
  getUserFromInvitationCode(code, gatewayUrl) {
    return this.transmit.getUserFromInvitationCode(code, gatewayUrl);
  }
  initializeTransmitSdk(config) {
    if (this.activeIdp === "transmit") {
      this.transmit.initialize(config);
    }
  }
  // Enhanced login method to handle Transmit journey-based authentication
  login(opts) {
    return __async(this, null, function* () {
      if (opts?.redirectPath) sessionStorage.setItem("post_login_url", opts.redirectPath);
      if (this.transport === "cookie") {
        return this.cookieLogin(opts);
      }
      if (this.activeIdp === "transmit") {
        try {
          if (opts?.username && opts?.password) {
            return yield this.handleTransmitJourneyLogin(opts.username, opts.password, opts.redirectPath);
          }
          const apiBase = this.getApiBase();
          if (!apiBase) throw new Error("No apiBase configured for transmit");
          const body = {
            username: opts?.username ?? "",
            password: opts?.password ?? ""
          };
          const res = yield firstValueFrom(this.http.post(apiBase + "/auth/login", body, {
            withCredentials: true
          }));
          if (res?.csrfToken && res?.expiresIn) {
            this.session.set(res.csrfToken, res.expiresIn);
            this.session.scheduleRefresh({
              url: apiBase + "/auth/refresh",
              csrfHeaderName: "X-Csrf-Token",
              skewSeconds: 30
            });
          }
          const dest = opts?.redirectPath || "/";
          window.location.assign(dest);
          return;
        } catch (e) {
          throw e;
        }
      }
      const customParams = {};
      if (opts?.prompt) customParams["prompt"] = opts.prompt;
      this.oidc.authorize(this.activeIdp, {
        customParams
      });
    });
  }
  /**
   * Handle Transmit journey-based login with full MFA support
   */
  handleTransmitJourneyLogin(username, password, redirectPath) {
    return __async(this, null, function* () {
      try {
        const journeyName = this.tenant?.idps?.transmit?.transmitConfig?.loginJourneyName || "web-login-2.0";
        yield this.initializeTransmitJourney(journeyName);
        let response = yield this.submitTransmitResponse("password", {
          username,
          password
        });
        this.checkTransmitError(response);
        response = yield this.handleTransmitJourneySteps(response);
        this.checkTransmitError(response);
        yield this.processTransmitAuthSuccess(response, redirectPath);
      } catch (error) {
        throw new Error(`Transmit login failed: ${error.message}`);
      }
    });
  }
  handleTransmitJourneyForgotCredentials(selectedCredentialName) {
    return __async(this, null, function* () {
      try {
        const journeyName = this.tenant?.idps?.transmit?.transmitConfig?.accountRecoveryJourneyName || "account-recovery";
        const environmentString = "trexis-sandbox";
        yield this.initializeTransmitJourney(journeyName, {
          additionalParams: {
            "env": environmentString
          }
        });
        const sendParam = {
          [selectedCredentialName]: "true"
        };
        const response = yield this.submitTransmitResponse("client_input", sendParam);
        return response.journeyStepId;
      } catch (error) {
        throw new Error(`Transmit forgot credentials flow failed: ${error.message}`);
      }
    });
  }
  handleTransmitJourneyRetrieveUsername(formPayload) {
    return __async(this, null, function* () {
      try {
        let response = yield this.submitTransmitResponse("client_input", formPayload);
        this.checkTransmitError(response);
        response = yield this.handleTransmitJourneySteps(response);
        this.checkTransmitError(response);
        return response.data.json_data.username;
      } catch (error) {
        throw new Error(`Transmit forgot credentials flow failed: ${error.message}`);
      }
    });
  }
  handleTransmitJourneyGenerateResetPasswordLink(formPayload) {
    return __async(this, null, function* () {
      try {
        let response = yield this.submitTransmitResponse("client_input", formPayload);
        this.checkTransmitError(response);
        response = yield this.handleTransmitJourneySteps(response);
        this.checkTransmitError(response);
        return true;
      } catch (error) {
        throw new Error(`Transmit forgot credentials flow failed: ${error.message}`);
      }
    });
  }
  /**
   * Initialize Transmit authentication journey
   */
  initializeTransmitJourney(journeyName, additionalParams) {
    return __async(this, null, function* () {
      if (typeof window !== "undefined" && window.tsPlatform?.ido) {
        const idoResponse = additionalParams ? yield window.tsPlatform.ido.startJourney(`${journeyName}`, additionalParams).then((response) => {
          return response;
        }) : yield window.tsPlatform.ido.startJourney(`${journeyName}`).then((response) => {
          return response;
        });
        return idoResponse;
      }
      throw new Error("Transmit SDK not initialized");
    });
  }
  /**
   * Handle all Transmit journey steps including MFA
   */
  handleTransmitJourneySteps(response) {
    return __async(this, null, function* () {
      const TransmitJourneyStepId = {
        SUCCESS: "action:success",
        REJECT: "action:rejection",
        INFORMATION: "action:information",
        DRS: "action:drs_trigger_action",
        OTP: "otp_target"
      };
      let currentResponse = response;
      while (currentResponse?.journeyStepId) {
        switch (currentResponse.journeyStepId) {
          case TransmitJourneyStepId.INFORMATION:
            currentResponse = yield this.submitTransmitResponse("client_input", null);
            return this.handleTransmitJourneySteps(currentResponse);
          case TransmitJourneyStepId.DRS:
            const tokenResponse = yield this.triggerTransmitAction("login", null);
            const actionToken = tokenResponse.actionToken;
            currentResponse = yield this.submitTransmitResponse("client_input", {
              action_token: actionToken
            });
            return this.handleTransmitJourneySteps(currentResponse);
          case TransmitJourneyStepId.OTP:
            currentResponse = yield this.handleTransmitMFA(currentResponse);
            break;
          case TransmitJourneyStepId.SUCCESS:
            return currentResponse;
          case TransmitJourneyStepId.REJECT:
            throw new Error("Authentication rejected");
          default:
            return currentResponse;
        }
        this.checkTransmitError(currentResponse);
      }
      return currentResponse;
    });
  }
  /**
   * Handle MFA step - emit event for UI handling
   */
  handleTransmitMFA(response) {
    return __async(this, null, function* () {
      const mfaEvent = new CustomEvent("trexis:mfa-required", {
        detail: {
          type: "selectMfaMethod",
          component: "SelectMfaMethodPageComponent",
          journeyStepId: response.journeyStepId,
          availableMethods: response.data.app_data
          // TODO: will be populated from response param later
        }
      });
      window.dispatchEvent(mfaEvent);
      return new Promise((resolve, reject) => {
        const handleMfaComplete = (event) => {
          window.removeEventListener("trexis:mfa-completed", handleMfaComplete);
          if (event.detail.success) {
            resolve(event.detail.response);
          } else {
            reject(new Error(event.detail.error || "MFA selection failed"));
          }
        };
        window.addEventListener("trexis:mfa-completed", handleMfaComplete);
        setTimeout(() => {
          window.removeEventListener("trexis:mfa-completed", handleMfaComplete);
          reject(new Error("MFA timeout - no response received within 5 minutes"));
        }, 3e5);
      });
    });
  }
  /**
   * Complete MFA selection (called by UI component)
   */
  completeMfaSelection(mfaData) {
    return this.submitTransmitResponse(mfaData?.method, {}).then((response) => {
      sessionStorage.removeItem("mfa-data");
      const event = new CustomEvent("trexis:mfa-enter-code-requested", {
        detail: {
          success: true,
          response,
          mfaData
        }
      });
      window.dispatchEvent(event);
    }).catch((error) => {
      sessionStorage.removeItem("mfa-data");
      const event = new CustomEvent("trexis:mfa-completed", {
        detail: {
          success: false,
          error: error.message,
          mfaData
        }
      });
      window.dispatchEvent(event);
    });
  }
  completeMfaCodeEntry(codeInput) {
    return __async(this, null, function* () {
      try {
        let response = yield this.submitTransmitResponse("client_input", {
          passcode: codeInput
        });
        this.checkTransmitError(response);
        while (response?.journeyStepId === "action:information") {
          response = yield this.submitTransmitResponse("client_input", {});
        }
        const event = new CustomEvent("trexis:mfa-completed", {
          detail: {
            success: true,
            response: JSON.parse(response.data.json_data.json_string)
          }
        });
        window.dispatchEvent(event);
      } catch (error) {
        const event = new CustomEvent("trexis:mfa-completed", {
          detail: {
            success: false,
            error: error.message || "MFA verification failed"
          }
        });
        window.dispatchEvent(event);
      }
    });
  }
  /**
   * Cancel MFA process (called by UI component)
   */
  cancelMfa(reason) {
    const event = new CustomEvent("trexis:mfa-completed", {
      detail: {
        success: false,
        error: reason || "MFA process cancelled by user"
      }
    });
    window.dispatchEvent(event);
  }
  /**
   * Handle MFA challenge (public method for UI integration)
   */
  handleMFA(mfaData) {
    return __async(this, null, function* () {
      if (this.activeIdp !== "transmit") {
        throw new Error("MFA handling only available for Transmit IDP");
      }
      try {
        let response;
        switch (mfaData.type) {
          case "otp":
          case "sms":
          case "email":
            response = yield this.submitTransmitResponse("client_input", {
              passcode: mfaData.data?.code || mfaData.data?.passcode
            });
            break;
          case "totp":
            response = yield this.submitTransmitResponse("client_input", {
              totp: mfaData.data?.code
            });
            break;
          default:
            throw new Error(`Unsupported MFA type: ${mfaData.type}`);
        }
        while (response?.journeyStepId === "action:information") {
          response = yield this.submitTransmitResponse("client_input", {});
        }
        return {
          success: true,
          data: response,
          nextStep: response?.journeyStepId !== "action:success"
        };
      } catch (error) {
        return {
          success: false,
          error: error.message || "MFA verification failed"
        };
      }
    });
  }
  /**
   * Resend MFA code
   */
  resendMfaCode() {
    return __async(this, null, function* () {
      if (this.activeIdp !== "transmit") {
        throw new Error("MFA resend only available for Transmit IDP");
      }
      try {
        yield this.submitTransmitResponse("resend_otp", {});
      } catch (error) {
        throw new Error(`Failed to resend MFA code: ${error.message}`);
      }
    });
  }
  /**
   * Process successful Transmit authentication
   */
  processTransmitAuthSuccess(jsonPayload, redirectPath) {
    return __async(this, null, function* () {
      try {
        if (jsonPayload) {
          if (typeof jsonPayload === "string") {
            jsonPayload = JSON.parse(jsonPayload);
          }
          const jsonObject = jsonPayload;
          for (const [key, value] of Object.entries(jsonObject)) {
            if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
              sessionStorage.setItem(key, value.toString());
            } else {
              sessionStorage.setItem(key, JSON.stringify(value));
            }
          }
        }
        sessionStorage.setItem("transmit_authenticated", "true");
        sessionStorage.setItem("token_timestamp", Date.now().toString());
        this.writeTransmitSessionRecord(jsonPayload);
        this.markInitDone("transmit-auth-success");
        const destination = redirectPath || sessionStorage.getItem("post_login_url") || "/";
        sessionStorage.removeItem("post_login_url");
        window.location.assign(destination);
      } catch (error) {
        throw new Error(`Failed to process authentication: ${error.message}`);
      }
    });
  }
  /**
   * Check for Transmit-specific errors
   */
  checkTransmitError(response) {
    if (!response) return;
    const err = response?.error_data ?? response?.data?.error_data;
    if (!err) return;
    if (typeof err === "string" && err.startsWith("{")) {
      try {
        const parsed = JSON.parse(err);
        throw new Error(parsed.code ?? parsed.message ?? "Authentication failed");
      } catch {
        throw new Error("Authentication failed");
      }
    }
    if (response.data?.button_text === "Exit" && response?.data?.text) {
      throw new Error(response.data.text);
    }
    if (err === "password_locked") throw new Error("Password is locked");
    if (typeof err === "string") throw new Error(err);
  }
  /** Build an AAOC-like sessionStorage record for the Transmit IDP so host logic can detect current IDP uniformly */
  writeTransmitSessionRecord(jsonPayload) {
    try {
      const idpKey = "transmit";
      const cfg = this.getTenantConfigFor("transmit");
      const issuer = cfg?.issuer || cfg?.transmitConfig?.idoServerPath || "";
      const base = (issuer || "").replace(/\/$/, "");
      const endpoints = {
        issuer,
        jwksUri: base + "/.well-known/jwks.json",
        authorizationEndpoint: base + "/authorize",
        tokenEndpoint: base + "/oauth/token",
        userInfoEndpoint: base + "/userinfo",
        revocationEndpoint: base + "/oauth/revoke"
      };
      if (typeof jsonPayload === "string") {
        try {
          jsonPayload = JSON.parse(jsonPayload);
        } catch {
          jsonPayload = {};
        }
      }
      const authn = jsonPayload && typeof jsonPayload === "object" ? jsonPayload : {};
      const accessToken = authn.access_token || localStorage.getItem("access_token") || "";
      const refreshToken = authn.refresh_token || localStorage.getItem("refresh_token") || "";
      const idToken = authn.id_token || localStorage.getItem("id_token") || "";
      const scope = authn.scope || localStorage.getItem("scope") || "";
      const tokenType = authn.token_type || localStorage.getItem("token_type") || "Bearer";
      const expiresIn = Number(authn.expires_in || localStorage.getItem("expires_in") || 0);
      const state = authn.state || "";
      const session_state = authn.session_state || "";
      const access_token_expires_at = expiresIn > 0 ? Date.now() + expiresIn * 1e3 : void 0;
      let userData = null;
      try {
        if (idToken) {
          const parts = idToken.split(".");
          if (parts.length === 3) userData = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
        }
      } catch {
      }
      if (!userData) {
        try {
          const uStr = localStorage.getItem("user_info") || localStorage.getItem("userInfo");
          if (uStr) userData = JSON.parse(uStr);
        } catch {
        }
      }
      const record = {
        storageCustomParamsAuthRequest: {},
        storageCodeFlowInProgress: false,
        authWellKnownEndPoints: endpoints,
        storageSilentRenewRunning: "",
        authStateControl: "",
        authNonce: null,
        codeVerifier: "",
        authnResult: {
          access_token: accessToken,
          refresh_token: refreshToken,
          id_token: idToken,
          scope,
          expires_in: expiresIn || 0,
          token_type: tokenType,
          state,
          session_state
        },
        jwtKeys: {
          keys: []
        },
        authzData: idToken || "",
        access_token_expires_at,
        userData,
        session_state
      };
      sessionStorage.setItem(idpKey, JSON.stringify(record));
    } catch {
    }
  }
  // Delegate helpers to service (ensures single place using window.tsPlatform)
  submitTransmitResponse(type, data) {
    return this.transmit.submitClientResponse(type, data);
  }
  triggerTransmitAction(type, data) {
    return this.transmit.triggerActionEvent(type, data);
  }
  static \u0275fac = function IdentityFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IdentityFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _IdentityFacade,
    factory: _IdentityFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(IdentityFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();
function toOpenIdConfig(idp, base) {
  const origin = document.location.origin;
  const isTransmit = idp === "transmit";
  const redirectUrl = String(base.redirectUri || "").replace("{{origin}}", origin);
  const postLogoutRedirectUri = String(base.postLogoutRedirectUri || base.redirectUri || "").replace("{{origin}}", origin);
  const scope = base.scope || "openid profile email offline_access";
  return {
    configId: idp,
    authority: base.issuer,
    authWellknownUrlSuffix: isTransmit ? "/oidc/.well-known/openid-configuration" : "/.well-known/openid-configuration",
    redirectUrl,
    postLogoutRedirectUri,
    clientId: base.clientId,
    responseType: "code",
    scope,
    useRefreshToken: true,
    silentRenew: true,
    renewTimeBeforeTokenExpiresInSeconds: 30,
    disableRefreshIdTokenAuthTimeValidation: idp === "entra" || idp === "entra_cookie",
    maxIdTokenIatOffsetAllowedInSeconds: idp === "entra" || idp === "entra_cookie" ? 600 : 60,
    logLevel: idp === "entra" || idp === "entra_cookie" ? LogLevel.Debug : LogLevel.Error,
    customParamsAuthRequest: base.customAuthParams,
    customParamsCodeRequest: base.customTokenParams,
    secureRoutes: base.apiBase ? [base.apiBase] : []
  };
}
var MultiConfigLoader = class {
  http;
  url;
  constructor(http, url) {
    this.http = http;
    this.url = url;
  }
  resolved(url) {
    return new URL(url, document.baseURI).toString();
  }
  loadConfigs() {
    const resolvedUrl = this.resolved(this.url);
    const obs = this.http.get(resolvedUrl).pipe(map$1((cfg) => {
      if (!cfg?.idps) throw new Error(`Invalid tenant config at ${resolvedUrl}`);
      const ids = ["okta", "keycloak", "entra", "transmit"];
      const out = ids.map((id) => cfg.idps[id] ? toOpenIdConfig(id, cfg.idps[id]) : null).filter((x) => !!x);
      return out;
    }), catchError((err) => {
      return throwError(() => err);
    }), shareReplay$1(1));
    return obs;
  }
};
function provideIdentitySdk(opts) {
  return makeEnvironmentProviders([provideAuth({
    loader: {
      provide: StsConfigLoader,
      useFactory: () => new MultiConfigLoader(inject(HttpClient), opts.configUrl)
    }
  }), IdentityFacade, {
    provide: APP_INITIALIZER,
    multi: true,
    useFactory: () => {
      const http = inject(HttpClient);
      const facade = inject(IdentityFacade);
      const events = inject(PublicEventsService);
      const oidc = inject(OidcSecurityService);
      const transmitSvc = inject(TransmitAuthService);
      window.__trexis_identity_client__ = facade;
      if (opts.defaultIdp) {
        facade.withIdp(opts.defaultIdp);
        window.__trexis_default_idp__ = opts.defaultIdp;
      }
      events.registerForEvents().subscribe();
      return () => __async(null, null, function* () {
        sessionStorage.removeItem("__trexis_authing__");
        sessionStorage.removeItem("__trexis_authing_ts__");
        try {
          const cfg = yield firstValueFrom(http.get(opts.configUrl));
          facade.setTenantConfig(cfg);
          try {
            if (cfg?.defaultIdp) {
              window.__trexis_default_idp__ = cfg.defaultIdp;
              facade.withIdp(cfg.defaultIdp);
            }
          } catch {
          }
          if (cfg?.idps?.transmit) {
            try {
              yield new Promise((resolve, reject) => {
                if (window.tsPlatform) return resolve();
                const s = document.createElement("script");
                s.src = "/assets/transmit-sdk/ts-platform-websdk.js";
                s.async = true;
                s.defer = true;
                s.onload = () => resolve();
                s.onerror = () => resolve();
                document.head.appendChild(s);
              });
              const t = cfg.idps.transmit;
              const tc = {
                clientId: t?.clientId,
                idoServerPath: t?.idoServerPath || t?.ido?.serverPath || t?.issuer,
                applicationId: t?.applicationId || t?.customAuthParams?.applicationId,
                resource: t?.resource || t?.customAuthParams?.resource,
                drsServerPath: t?.drsServerPath || t?.customAuthParams?.drsServerPath || t?.issuer,
                webauthnServerPath: t?.webauthnServerPath || t?.customAuthParams?.webauthnServerPath || t?.issuer
              };
              if (tc.clientId && tc.idoServerPath && tc.applicationId && tc.drsServerPath && tc.webauthnServerPath) {
                transmitSvc.initialize(tc);
              }
            } catch {
            }
          }
        } catch (e) {
        }
        try {
          if (facade.getActiveTransport?.() === "cookie") {
            return;
          }
          const result = yield firstValueFrom(oidc.checkAuthMultiple(window.location.href));
        } catch (e) {
        }
      });
    }
  }]);
}
var AUTH_LOCK_KEY = "__trexis_authing__";
var AUTH_LOCK_TS = "__trexis_authing_ts__";
var AUTH_LOCK_MS = 9e4;
function setLock() {
  sessionStorage.setItem(AUTH_LOCK_KEY, "1");
  sessionStorage.setItem(AUTH_LOCK_TS, String(Date.now()));
}
function clearLock() {
  sessionStorage.removeItem(AUTH_LOCK_KEY);
  sessionStorage.removeItem(AUTH_LOCK_TS);
}
function lockActive() {
  const v = sessionStorage.getItem(AUTH_LOCK_KEY);
  const ts = Number(sessionStorage.getItem(AUTH_LOCK_TS) || "0");
  return v === "1" && Date.now() - ts < AUTH_LOCK_MS;
}
function pathFromSegments(segments) {
  const p = "/" + segments.map((s) => s.path).join("/");
  const q = window.location.search || "";
  return p + q;
}
function decideAndMaybeLogin(destUrl) {
  return __async(this, null, function* () {
    const id = inject(IdentityFacade);
    const router = inject(Router);
    const isTransmitIdp = id.getActiveIdp?.() === "transmit";
    if (isTransmitIdp && !(yield id.isAuthenticated())) {
      router.navigateByUrl("/auth");
      return false;
    }
    yield id.initDone;
    if (destUrl.startsWith("/auth/callback")) {
      return true;
    }
    const bearerValid = yield id.isAuthenticated();
    if (bearerValid) {
      return true;
    }
    const transport = id.getActiveTransport?.() ?? "oidc";
    if (transport === "cookie" && id.cookieSessionValid) {
      const cookieValid = yield id.cookieSessionValid();
      if (cookieValid) {
        return true;
      }
    }
    if (!lockActive()) {
      setLock();
      yield id.login({
        redirectPath: destUrl
      });
    } else {
    }
    return false;
  });
}
var authCanMatch = (route, segments) => __async(null, null, function* () {
  const dest = pathFromSegments(segments) || "/";
  return decideAndMaybeLogin(dest);
});
var authCanActivate = (route, state) => __async(null, null, function* () {
  const dest = state?.url || "/";
  return decideAndMaybeLogin(dest);
});
function clearAuthLock() {
  clearLock();
}
var authGuard = authCanMatch;
var identityAuthInterceptor = (req, next) => {
  if (req.url.includes("/assets/tenant-config.json") || req.url.startsWith("data:")) {
    return next(req);
  }
  const id = window.__trexis_identity_client__;
  if (!id) return next(req);
  const isAuthEndpoint = /\/auth\/(callback|refresh)\b/.test(req.url);
  return from(id.initDone).pipe(switchMap(() => __async(null, null, function* () {
    const apiBase = id.apiBase?.() ?? id.getApiBase?.() ?? "";
    const authBase = id.backendAuthBase?.() ?? apiBase;
    const transport = id.getActiveTransport?.() ?? "oidc";
    const cfgAny = id.tenant?.idps?.[id.currentIdp?.()];
    const attachBearerToo = !!cfgAny?.cookie?.attachBearerToApi;
    const looksLikeApi = apiBase && req.url.startsWith(apiBase) || authBase && req.url.startsWith(authBase) || req.url.includes("/auth/");
    let nextReq = req;
    if (looksLikeApi) {
      nextReq = nextReq.clone({
        withCredentials: true
      });
    }
    if (!isAuthEndpoint) {
      const token = yield id.getAccessToken();
      const shouldAttach = !!token && (transport === "oidc" || attachBearerToo);
      if (shouldAttach) {
        nextReq = nextReq.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        });
      } else if (token && transport === "cookie" && !attachBearerToo) {
      }
    } else {
    }
    return next(nextReq);
  })), switchMap((x) => x));
};
var authInterceptor = identityAuthInterceptor;
var cookieCredsInterceptor = (req, next) => {
  const isGateway = req.url.startsWith("https://gateway.dev.trexis.cloud");
  return next(isGateway ? req.clone({
    withCredentials: true
  }) : req);
};
var CallbackComponent = class _CallbackComponent {
  router = inject(Router);
  http = inject(HttpClient);
  id = inject(IdentityFacade);
  session = inject(CookieSessionService);
  ngOnInit() {
    return __async(this, null, function* () {
      const already = sessionStorage.getItem("__cookie_cb_done__");
      if (already === "1") {
        yield this.finish("/");
        return;
      }
      const url = new URL(window.location.href);
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      if (this.id.getActiveTransport() !== "cookie") {
        yield this.finish("/");
        return;
      }
      const cfg = this.id.getTenantConfigFor("entra_cookie");
      if (!cfg) {
        yield this.finish("/");
        return;
      }
      const codeVerifier = sessionStorage.getItem("pkce_verifier_entra_cookie");
      const expectedState = sessionStorage.getItem("state_entra_cookie");
      if (!code || !codeVerifier) {
        yield this.finish("/");
        return;
      }
      if (state !== expectedState) {
        yield this.finish("/");
        return;
      }
      const redirectUri = cfg.redirectUri.replace("{{origin}}", location.origin);
      const backendCallbackUrl = cfg?.session?.backendCallbackUrl || `${cfg.apiBase}/auth/callback`;
      const form = new HttpParams({
        fromObject: __spreadValues({
          provider: "entra",
          // backend expects 'entra'
          grant_type: "authorization_code",
          client_id: cfg.clientId,
          redirect_uri: redirectUri,
          // MUST match Azure app registration
          code_verifier: codeVerifier,
          code
        }, state ? {
          state
        } : {})
      });
      try {
        const response = yield this.http.post(backendCallbackUrl, form.toString(), {
          headers: new HttpHeaders().set("Content-Type", "application/x-www-form-urlencoded").set("X-Requested-With", "XMLHttpRequest"),
          withCredentials: true
          // accept HttpOnly cookies
        }).toPromise();
        sessionStorage.setItem("__cookie_cb_done__", "1");
        if (response && typeof response === "object" && "csrfToken" in response) {
          const sessCfg = cfg?.session || {};
          const expiresIn = response.expiresIn ?? response.expires_in ?? 3600;
          const refreshUrl = sessCfg.backendRefreshUrl || `${cfg.apiBase}/auth/refresh`;
          const csrfHeaderName = sessCfg.csrfHeaderName || "X-Csrf-Token";
          const skewSeconds = Number(sessCfg.skewSeconds ?? 30);
          this.session.set(response.csrfToken, expiresIn);
          this.session.scheduleRefresh({
            url: refreshUrl,
            csrfHeaderName,
            skewSeconds
          });
          this.id.storeCsrf(response.csrfToken, expiresIn);
        }
        const accessToken = response?.accessToken || response?.access_token;
        const refreshToken = response?.refreshToken || response?.refresh_token;
        if (accessToken) {
          try {
            document.cookie = `txb_access_token=${encodeURIComponent(accessToken)}; Path=/; SameSite=None; Secure`;
          } catch (e) {
          }
        }
        if (refreshToken) {
          try {
            document.cookie = `refresh_token=${encodeURIComponent(refreshToken)}; Path=/; SameSite=None; Secure`;
          } catch (e) {
          }
        }
        yield this.finish("/");
      } catch (err) {
        yield this.finish("/");
      }
    });
  }
  finish(dest) {
    return __async(this, null, function* () {
      clearAuthLock();
      sessionStorage.removeItem("pkce_verifier_entra_cookie");
      sessionStorage.removeItem("state_entra_cookie");
      const to = sessionStorage.getItem("post_login_url") || dest;
      try {
        yield this.router.navigateByUrl(to);
      } catch (error) {
        yield this.router.navigateByUrl("/");
      }
    });
  }
  static \u0275fac = function CallbackComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CallbackComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({
    type: _CallbackComponent,
    selectors: [["auth-callback"]],
    decls: 5,
    vars: 0,
    consts: [[2, "margin", "2rem"], [2, "font-size", "0.8em", "color", "#666"]],
    template: function CallbackComponent_Template(rf, ctx) {
      if (rf & 1) {
        i0.\u0275\u0275elementStart(0, "div", 0)(1, "p");
        i0.\u0275\u0275text(2, "Signing you in\u2026");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(3, "p", 1);
        i0.\u0275\u0275text(4, "Processing authentication callback...");
        i0.\u0275\u0275elementEnd()();
      }
    },
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CallbackComponent, [{
    type: Component,
    args: [{
      standalone: true,
      selector: "auth-callback",
      template: `
    <div style="margin:2rem">
      <p>Signing you in\u2026</p>
      <p style="font-size:0.8em; color:#666;">Processing authentication callback...</p>
    </div>
  `
    }]
  }], null, null);
})();
var ClientResponseOptionType;
(function(ClientResponseOptionType2) {
  ClientResponseOptionType2["ClientInput"] = "password";
  ClientResponseOptionType2["Cancel"] = "cancel";
  ClientResponseOptionType2["Fail"] = "action_failure";
  ClientResponseOptionType2["Custom"] = "custom";
  ClientResponseOptionType2["Resend"] = "resend";
})(ClientResponseOptionType || (ClientResponseOptionType = {}));
export {
  AUTH_TOKEN_PROVIDER,
  CallbackComponent,
  ClientResponseOptionType,
  IdentityFacade,
  NoopAuthTokenProvider,
  TransmitAuthService as TransmitAuthSdkService,
  TransmitAuthService,
  authCanActivate,
  authCanMatch,
  authGuard,
  authInterceptor,
  clearAuthLock,
  cookieCredsInterceptor,
  createPkcePair,
  identityAuthInterceptor,
  provideIdentitySdk,
  provideNoopAuthTokenProvider
};
//# sourceMappingURL=_trexis_platform_identity_shared_sdk.rN2gl0JWoY-dev.js.map
