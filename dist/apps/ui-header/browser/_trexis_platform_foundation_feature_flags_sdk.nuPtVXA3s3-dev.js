import {
  __spreadValues
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/platform-foundation-feature-flags-sdk/fesm2022/trexis-platform-foundation-feature-flags-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, inject, Injectable, signal, computed, TemplateRef, ViewContainerRef, ChangeDetectorRef, effect, Input, Directive, makeEnvironmentProviders, APP_INITIALIZER } from "@angular/core";
import { of, map, shareReplay, Observable } from "rxjs";
import { GetTenantFeatureFlagsGQL, FeatureFlagChangedGQL } from "@trexis/platform-api-client-graphql-shared-sdk";
import { Router } from "@angular/router";
import { toObservable } from "@angular/core/rxjs-interop";
import { filter, tap, catchError, first, map as map$1 } from "rxjs/operators";
var FEATURE_FLAGS_API = new InjectionToken("FEATURE_FLAGS_API");
var GraphqlFeatureFlagsApi = class _GraphqlFeatureFlagsApi {
  listGql = inject(GetTenantFeatureFlagsGQL, {
    optional: true
  });
  subGql = inject(FeatureFlagChangedGQL, {
    optional: true
  });
  list() {
    if (!this.listGql) {
      console.warn("[FeatureFlags] GetTenantFeatureFlagsGQL not provided, returning empty");
      return of([]);
    }
    return this.listGql.fetch({}, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => res.data?.getTenantFeatureFlags ?? []), shareReplay(1));
  }
  get changes$() {
    if (!this.subGql) return void 0;
    return this.subGql.subscribe().pipe(map((res) => res.data?.featureFlagChanged ?? []));
  }
  static \u0275fac = function GraphqlFeatureFlagsApi_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlFeatureFlagsApi)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlFeatureFlagsApi,
    factory: _GraphqlFeatureFlagsApi.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlFeatureFlagsApi, [{
    type: Injectable
  }], null, null);
})();
var FEATURE_FLAGS_SDK_CONFIG = new InjectionToken("FEATURE_FLAGS_SDK_CONFIG");
var FeatureFlagsFacade = class _FeatureFlagsFacade {
  api = inject(FEATURE_FLAGS_API, {
    optional: true
  });
  cfg = inject(FEATURE_FLAGS_SDK_CONFIG, {
    optional: true
  });
  _initialized = false;
  _ready = signal(false);
  _flags = signal({});
  ready = this._ready.asReadonly();
  flags = this._flags.asReadonly();
  ready$ = toObservable(this.ready);
  flags$ = toObservable(this.flags);
  init() {
    if (this._initialized) return;
    this._initialized = true;
  }
  start(identityReady$) {
    this.init();
    if (!this.api) {
      this._ready.set(true);
      return;
    }
    identityReady$.pipe(filter(Boolean), tap(() => console.log("[FeatureFlags] Identity ready, fetching flags...")), catchError(() => of(false))).subscribe((ready) => {
      if (!ready) return;
      this.api.list().pipe(tap((list) => this.mergeFlags(list)), catchError(() => {
        this._ready.set(true);
        return of([]);
      })).subscribe(() => this._ready.set(true));
      if (this.api.changes$) {
        this.api.changes$.pipe(catchError(() => of([]))).subscribe((list) => this.mergeFlags(list));
      }
    });
  }
  isEnabledSignal(key, defaultValue = true) {
    return computed(() => {
      const v = this._flags()[key];
      return typeof v === "boolean" ? v : defaultValue;
    });
  }
  isEnabled$(key, defaultValue = true) {
    return toObservable(this.isEnabledSignal(key, defaultValue));
  }
  isEnabledSnapshot(key, defaultValue = true) {
    const v = this._flags()[key];
    return typeof v === "boolean" ? v : defaultValue;
  }
  mergeFlags(list) {
    if (!Array.isArray(list)) return;
    const next = __spreadValues({}, this._flags());
    for (const item of list) {
      if (item && item.featureFlagName) {
        next[item.featureFlagName] = !!item.enabled;
      }
    }
    this._flags.set(next);
  }
  static \u0275fac = function FeatureFlagsFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeatureFlagsFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _FeatureFlagsFacade,
    factory: _FeatureFlagsFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(FeatureFlagsFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var FeatureFlagGuard = class _FeatureFlagGuard {
  facade = inject(FeatureFlagsFacade);
  router = inject(Router);
  canActivate(route, _state) {
    return this.resolve(route.data || {});
  }
  canActivateChild(route, _state) {
    return this.resolve(route.data || {});
  }
  canLoad(route, _segments) {
    return this.resolve(route.data || {});
  }
  resolve(data) {
    const flags = Array.isArray(data?.["featureFlags"]) ? data["featureFlags"] : data?.["featureFlag"] ? [data["featureFlag"]] : [];
    const mode = data?.["mode"] || "all";
    const redirectTo = data?.["redirectTo"];
    if (flags.length === 0) return true;
    const values = flags.map((f) => {
      const inverted = f.startsWith("!");
      const name = inverted ? f.substring(1) : f;
      const enabled = this.facade.isEnabledSnapshot(name, true);
      return inverted ? !enabled : enabled;
    });
    const ok = mode === "any" ? values.some(Boolean) : values.every(Boolean);
    return ok ? true : redirectTo ? this.router.parseUrl(redirectTo) : false;
  }
  static \u0275fac = function FeatureFlagGuard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeatureFlagGuard)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _FeatureFlagGuard,
    factory: _FeatureFlagGuard.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(FeatureFlagGuard, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var FeatureFlagReadyResolver = class _FeatureFlagReadyResolver {
  facade = inject(FeatureFlagsFacade);
  resolve() {
    this.facade.init();
    return toObservable(this.facade.ready).pipe(filter(Boolean), first(), map$1(() => true));
  }
  static \u0275fac = function FeatureFlagReadyResolver_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeatureFlagReadyResolver)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _FeatureFlagReadyResolver,
    factory: _FeatureFlagReadyResolver.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(FeatureFlagReadyResolver, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var TxbFlagDirective = class _TxbFlagDirective {
  facade = inject(FeatureFlagsFacade);
  tpl = inject(TemplateRef);
  vcr = inject(ViewContainerRef);
  cd = inject(ChangeDetectorRef);
  keys = [];
  mode = "all";
  elseTpl = null;
  stop;
  /** NEW microsyntax input */
  set txbFlag(value) {
    const arr = Array.isArray(value) ? value : [value];
    this.keys = arr.map((v) => (v ?? "").trim()).filter(Boolean);
    this.bind();
  }
  /** LEGACY microsyntax input – forwards to txbFlag */
  set trexFlagLegacy(value) {
    this.txbFlag = value;
  }
  /** NEW: mode input */
  set txbFlagMode(m) {
    this.mode = m ?? "all";
    this.bind();
  }
  /** LEGACY: mode input – forwards to txbFlagMode */
  set trexFlagModeLegacy(m) {
    this.txbFlagMode = m;
  }
  /** NEW: else template */
  set txbFlagElse(tpl) {
    this.elseTpl = tpl;
    this.bind();
  }
  /** LEGACY: else template – forwards to txbFlagElse */
  set trexFlagElseLegacy(tpl) {
    this.txbFlagElse = tpl;
  }
  ngOnDestroy() {
    this.stop?.();
  }
  bind() {
    this.stop?.();
    const signals = this.keys.map((key) => {
      const inverted = key.startsWith("!");
      const clean = inverted ? key.substring(1) : key;
      const s = this.facade.isEnabledSignal(clean, true);
      return inverted ? computed(() => !s()) : s;
    });
    let visible = computed(() => true);
    if (signals.length > 0) {
      visible = this.mode === "any" ? computed(() => signals.some((s) => s())) : computed(() => signals.every((s) => s()));
    }
    const eff = effect(() => this.render(visible()));
    this.stop = () => eff.destroy();
  }
  render(show) {
    this.vcr.clear();
    if (show) {
      this.vcr.createEmbeddedView(this.tpl);
    } else if (this.elseTpl) {
      this.vcr.createEmbeddedView(this.elseTpl);
    }
    this.cd.markForCheck();
  }
  static \u0275fac = function TxbFlagDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbFlagDirective)();
  };
  static \u0275dir = /* @__PURE__ */ i0.\u0275\u0275defineDirective({
    type: _TxbFlagDirective,
    selectors: [["", "txbFlag", ""], ["", "trexFlag", ""]],
    inputs: {
      txbFlag: "txbFlag",
      trexFlagLegacy: [0, "trexFlag", "trexFlagLegacy"],
      txbFlagMode: "txbFlagMode",
      trexFlagModeLegacy: [0, "trexFlagMode", "trexFlagModeLegacy"],
      txbFlagElse: "txbFlagElse",
      trexFlagElseLegacy: [0, "trexFlagElse", "trexFlagElseLegacy"]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TxbFlagDirective, [{
    type: Directive,
    args: [{
      selector: "[txbFlag],[trexFlag]",
      standalone: true
    }]
  }], null, {
    txbFlag: [{
      type: Input,
      args: ["txbFlag"]
    }],
    trexFlagLegacy: [{
      type: Input,
      args: ["trexFlag"]
    }],
    txbFlagMode: [{
      type: Input,
      args: ["txbFlagMode"]
    }],
    trexFlagModeLegacy: [{
      type: Input,
      args: ["trexFlagMode"]
    }],
    txbFlagElse: [{
      type: Input,
      args: ["txbFlagElse"]
    }],
    trexFlagElseLegacy: [{
      type: Input,
      args: ["trexFlagElse"]
    }]
  });
})();
function provideFeatureFlagsFromGraphql(config = {}) {
  return makeEnvironmentProviders([{
    provide: FEATURE_FLAGS_SDK_CONFIG,
    useValue: config
  }, {
    provide: FEATURE_FLAGS_API,
    useClass: GraphqlFeatureFlagsApi
  }, FeatureFlagsFacade]);
}
function provideFeatureFlagsLocal(flags) {
  const api = {
    list: () => new Observable((o) => {
      o.next(Object.entries(flags).map(([k, v]) => ({
        featureFlagName: k,
        enabled: !!v
      })));
      o.complete();
    })
  };
  return makeEnvironmentProviders([{
    provide: FEATURE_FLAGS_API,
    useValue: api
  }, FeatureFlagsFacade, {
    provide: APP_INITIALIZER,
    multi: true,
    useFactory: (facade) => () => {
      facade.init();
    },
    deps: [FeatureFlagsFacade]
  }]);
}
export {
  FEATURE_FLAGS_API,
  FEATURE_FLAGS_SDK_CONFIG,
  FeatureFlagGuard,
  FeatureFlagReadyResolver,
  FeatureFlagsFacade,
  GraphqlFeatureFlagsApi,
  TxbFlagDirective,
  provideFeatureFlagsFromGraphql,
  provideFeatureFlagsLocal
};
//# sourceMappingURL=_trexis_platform_foundation_feature_flags_sdk.nuPtVXA3s3-dev.js.map
