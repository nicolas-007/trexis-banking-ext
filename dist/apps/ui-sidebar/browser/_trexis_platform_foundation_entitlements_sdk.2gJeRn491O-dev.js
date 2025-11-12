import {
  __async
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/platform-foundation-entitlements-sdk/fesm2022/trexis-platform-foundation-entitlements-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, inject, Injectable, signal, TemplateRef, ViewContainerRef, effect, Input, Directive, makeEnvironmentProviders } from "@angular/core";
import { map, shareReplay, EMPTY, of } from "rxjs";
import { ListUserEntitlementsGQL, UserEntitlementChangedGQL, ListEmployeeEntitlementsGQL, EmployeeEntitlementChangedGQL } from "@trexis/platform-api-client-graphql-shared-sdk";
import { toObservable } from "@angular/core/rxjs-interop";
import { filter, tap, catchError, map as map$1 } from "rxjs/operators";
import { Router } from "@angular/router";
var ENTITLEMENTS_API = new InjectionToken("ENTITLEMENTS_API");
var IS_EMPLOYEE_APP = new InjectionToken("IS_EMPLOYEE_APP");
var GraphqlEntitlementsApi = class _GraphqlEntitlementsApi {
  isEmployee = inject(IS_EMPLOYEE_APP);
  listUser = inject(ListUserEntitlementsGQL, {
    optional: true
  });
  onUserChanged = inject(UserEntitlementChangedGQL, {
    optional: true
  });
  listEmp = inject(ListEmployeeEntitlementsGQL, {
    optional: true
  });
  onEmpChanged = inject(EmployeeEntitlementChangedGQL, {
    optional: true
  });
  list() {
    if (this.isEmployee) {
      if (!this.listEmp) throw new Error("[Entitlements] ListEmployeeEntitlementsGQL not provided");
      return this.listEmp.fetch({}, {
        fetchPolicy: "network-only"
      }).pipe(map((res) => res.data?.listEmployeeEntitlements ?? []), shareReplay(1));
    } else {
      if (!this.listUser) throw new Error("[Entitlements] ListUserEntitlementsGQL not provided");
      return this.listUser.fetch({}, {
        fetchPolicy: "network-only"
      }).pipe(map((res) => res.data?.listUserEntitlements ?? []), shareReplay(1));
    }
  }
  onChange() {
    if (this.isEmployee) {
      if (!this.onEmpChanged) {
        return EMPTY;
      }
      return this.onEmpChanged.subscribe().pipe(map((res) => res.data?.employeeEntitlementChanged ?? []));
    } else {
      if (!this.onUserChanged) {
        return EMPTY;
      }
      return this.onUserChanged.subscribe().pipe(map((res) => res.data?.userEntitlementChanged ?? []));
    }
  }
  static \u0275fac = function GraphqlEntitlementsApi_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlEntitlementsApi)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlEntitlementsApi,
    factory: _GraphqlEntitlementsApi.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlEntitlementsApi, [{
    type: Injectable
  }], null, null);
})();
function parseExpression(expr) {
  if (!expr?.trim()) return [];
  const tokens = expr.trim().split(/\s+/);
  const result = [];
  let i = 0;
  let expectLogic = true;
  while (i < tokens.length) {
    let logic;
    if (expectLogic) {
      const t = tokens[i++];
      if (t !== "AND" && t !== "OR") {
        logic = "AND";
        i--;
      } else {
        logic = t;
      }
      expectLogic = false;
    } else {
      let ident = tokens[i++];
      let not = false;
      if (ident.startsWith("!")) {
        not = true;
        ident = ident.slice(1);
      }
      const {
        category,
        privilege,
        type,
        value
      } = parseIdentifier(ident);
      result.push({
        logic: not ? "NOT" : logic,
        category,
        type,
        value,
        privilege
      });
      expectLogic = true;
    }
  }
  return result;
}
function parseIdentifier(identifier) {
  const parts = identifier.split(".").map((s) => s.trim());
  if (parts.length < 3 || parts.length > 4) {
    throw new Error(`Invalid entitlement identifier: '${identifier}'`);
  }
  return {
    category: (parts[0] ?? "").replace(/\s/g, ""),
    privilege: (parts[1] ?? "").replace(/\s/g, ""),
    type: (Array.isArray(parts[2]) ? parts[2][0] : parts[2] ?? "").replace(/\s/g, ""),
    value: (parts[3] ?? "").replace(/\s/g, "")
  };
}
function evaluate(conds, maps) {
  return conds.reduce((acc, c) => {
    const found = maps.some((m) => m.category === c.category && m.type === c.type && m.value === c.value && m.privilege.toUpperCase() === c.privilege.toUpperCase());
    if (c.logic === "NOT") return acc && !found;
    if (c.logic === "AND") return acc && found;
    return acc || found;
  }, true);
}
var EntitlementsStore = class _EntitlementsStore {
  api = inject(ENTITLEMENTS_API);
  mapsSig = signal([]);
  readySig = signal(false);
  maps = this.mapsSig.asReadonly();
  ready = this.readySig.asReadonly();
  changed$ = toObservable(this.mapsSig);
  init() {
  }
  start(identityReady$) {
    identityReady$.pipe(filter(Boolean), tap(() => console.log("[Entitlements] Identity ready, fetching entitlements...")), catchError(() => of(false))).subscribe((ready) => {
      if (!ready) return;
      this.api.list().pipe(map$1((list) => this.mapToFlat(list)), catchError(() => {
        this.readySig.set(true);
        return EMPTY;
      })).subscribe((maps) => {
        this.mapsSig.set(maps);
        this.readySig.set(true);
      });
      this.api.onChange().pipe(map$1((list) => this.mapToFlat(list)), catchError(() => EMPTY)).subscribe((maps) => {
        this.mapsSig.set(maps);
      });
    });
  }
  has(expression) {
    if (!this.ready()) return false;
    const conds = parseExpression(expression);
    return evaluate(conds, this.maps());
  }
  whenReady() {
    if (this.ready()) return Promise.resolve();
    return new Promise((resolve) => {
      const unsub = this.changed$.subscribe(() => {
        if (this.ready()) {
          unsub.unsubscribe();
          resolve();
        }
      });
    });
  }
  mapToFlat(items) {
    const out = [];
    for (const e of items) {
      const cat = (e.functionDefinition?.category ?? "").replace(/\s/g, "");
      const types = (e.functionDefinition?.types ?? []).map((t) => String(t).replace(/\s/g, ""));
      const value = (e.functionDefinition?.value ?? "").replace(/\s/g, "");
      const perms = e.permissions ?? [];
      for (const t of types) {
        for (const p of perms) {
          out.push({
            category: cat,
            type: t,
            value,
            privilege: p
          });
        }
      }
    }
    return out;
  }
  static \u0275fac = function EntitlementsStore_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EntitlementsStore)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _EntitlementsStore,
    factory: _EntitlementsStore.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(EntitlementsStore, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var EntitlementsGuard = class _EntitlementsGuard {
  store = inject(EntitlementsStore);
  router = inject(Router);
  canActivate(route, state) {
    return __async(this, null, function* () {
      return this.check(route.data?.["entitlements"], route.data?.["redirectTo"], route, state);
    });
  }
  canActivateChild(route, state) {
    return __async(this, null, function* () {
      return this.check(route.data?.["entitlements"], route.data?.["redirectTo"], route, state);
    });
  }
  canLoad(route, segments) {
    return __async(this, null, function* () {
      return this.check(route.data?.["entitlements"], route.data?.["redirectTo"], route, segments);
    });
  }
  check(expr, redirect, route, state) {
    return __async(this, null, function* () {
      if (!expr) return true;
      yield this.store.whenReady();
      const ok = this.store.has(expr);
      if (ok) return true;
      if (typeof redirect === "function") {
        const url = yield redirect(route, state);
        return url ? this.router.parseUrl(url) : false;
      }
      if (typeof redirect === "string") {
        return this.router.parseUrl(redirect);
      }
      return false;
    });
  }
  static \u0275fac = function EntitlementsGuard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EntitlementsGuard)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _EntitlementsGuard,
    factory: _EntitlementsGuard.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(EntitlementsGuard, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var TxbEntitledDirective = class _TxbEntitledDirective {
  tpl = inject(TemplateRef);
  vcr = inject(ViewContainerRef);
  store = inject(EntitlementsStore);
  expr = "";
  rendered = false;
  set txbEntitled(value) {
    this.expr = (value ?? "").trim();
    this.update();
  }
  set txbEntitledElse(alternative) {
    this._else = alternative;
    this.update();
  }
  _else = null;
  constructor() {
    effect(() => {
      void this.store.ready();
      void this.store.maps();
      this.update();
    });
  }
  update() {
    const can = this.expr ? this.store.has(this.expr) : false;
    this.vcr.clear();
    if (can) {
      this.vcr.createEmbeddedView(this.tpl);
      this.rendered = true;
    } else if (this._else) {
      this.vcr.createEmbeddedView(this._else);
      this.rendered = false;
    } else {
      this.rendered = false;
    }
  }
  static \u0275fac = function TxbEntitledDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbEntitledDirective)();
  };
  static \u0275dir = /* @__PURE__ */ i0.\u0275\u0275defineDirective({
    type: _TxbEntitledDirective,
    selectors: [["", "txbEntitled", ""]],
    inputs: {
      txbEntitled: "txbEntitled",
      txbEntitledElse: "txbEntitledElse"
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TxbEntitledDirective, [{
    type: Directive,
    args: [{
      selector: "[txbEntitled]",
      standalone: true
    }]
  }], () => [], {
    txbEntitled: [{
      type: Input
    }],
    txbEntitledElse: [{
      type: Input
    }]
  });
})();
var ENTITLEMENTS_SDK_CONFIG = new InjectionToken("ENTITLEMENTS_SDK_CONFIG");
function provideEntitlementsFromGraphql(config) {
  return makeEnvironmentProviders([{
    provide: ENTITLEMENTS_SDK_CONFIG,
    useValue: config
  }, {
    provide: IS_EMPLOYEE_APP,
    useValue: !!config.isEmployeeApp
  }, {
    provide: ENTITLEMENTS_API,
    useClass: GraphqlEntitlementsApi
  }, EntitlementsStore]);
}
export {
  ENTITLEMENTS_API,
  ENTITLEMENTS_SDK_CONFIG,
  EntitlementsGuard,
  EntitlementsStore,
  GraphqlEntitlementsApi,
  IS_EMPLOYEE_APP,
  TxbEntitledDirective,
  evaluate,
  parseExpression,
  parseIdentifier,
  provideEntitlementsFromGraphql
};
//# sourceMappingURL=_trexis_platform_foundation_entitlements_sdk.2gJeRn491O-dev.js.map
