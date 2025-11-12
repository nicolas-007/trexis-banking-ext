import {
  __async,
  __spreadValues
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/business-workspace-sdk/fesm2022/trexis-business-workspace-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, Inject, Injectable, Optional, inject } from "@angular/core";
import { map, BehaviorSubject, tap, shareReplay, combineLatest } from "rxjs";
import * as i1 from "@trexis/platform-api-client-graphql-shared-sdk";
import { ListWorkspacesGQL as ListWorkspacesGQL2, GetTotalWorkspaceBalancesGQL as GetTotalWorkspaceBalancesGQL2, ListEmployeeWorkspacesGQL as ListEmployeeWorkspacesGQL2 } from "@trexis/platform-api-client-graphql-shared-sdk";
import { mapEmployeeWorkspaces, mapUserWorkspacesWithBalances, pickInitialWorkspaceId } from "@trexis/domain-workspace-sdk";
export * from "@trexis/domain-workspace-sdk";
import { Router } from "@angular/router";
var WORKSPACE_CONFIG = new InjectionToken("WORKSPACE_CONFIG");
var WORKSPACE_API = new InjectionToken("WORKSPACE_API");
var GraphqlWorkspaceApi = class _GraphqlWorkspaceApi {
  listWorkspacesGQL;
  getTotalWorkspaceBalancesGQL;
  listEmployeeWorkspacesGQL;
  cfg;
  constructor(listWorkspacesGQL, getTotalWorkspaceBalancesGQL, listEmployeeWorkspacesGQL, cfg) {
    this.listWorkspacesGQL = listWorkspacesGQL;
    this.getTotalWorkspaceBalancesGQL = getTotalWorkspaceBalancesGQL;
    this.listEmployeeWorkspacesGQL = listEmployeeWorkspacesGQL;
    this.cfg = cfg;
  }
  listAll() {
    const fetchPolicy = "network-only";
    if (this.cfg.isEmployeeApp) {
      return this.listEmployeeWorkspacesGQL.fetch({}, {
        fetchPolicy
      }).pipe(map((res) => mapEmployeeWorkspaces(res.data)));
    }
    return this.getTotalWorkspaceBalancesGQL.fetch({}, {
      fetchPolicy
    }).pipe(map((res) => mapUserWorkspacesWithBalances(res.data)));
  }
  static \u0275fac = function GraphqlWorkspaceApi_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlWorkspaceApi)(i0.\u0275\u0275inject(ListWorkspacesGQL2), i0.\u0275\u0275inject(GetTotalWorkspaceBalancesGQL2), i0.\u0275\u0275inject(ListEmployeeWorkspacesGQL2), i0.\u0275\u0275inject(WORKSPACE_CONFIG));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _GraphqlWorkspaceApi,
    factory: _GraphqlWorkspaceApi.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(GraphqlWorkspaceApi, [{
    type: Injectable
  }], () => [{
    type: i1.ListWorkspacesGQL,
    decorators: [{
      type: Inject,
      args: [ListWorkspacesGQL2]
    }]
  }, {
    type: i1.GetTotalWorkspaceBalancesGQL,
    decorators: [{
      type: Inject,
      args: [GetTotalWorkspaceBalancesGQL2]
    }]
  }, {
    type: i1.ListEmployeeWorkspacesGQL,
    decorators: [{
      type: Inject,
      args: [ListEmployeeWorkspacesGQL2]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [WORKSPACE_CONFIG]
    }]
  }], null);
})();
var WORKSPACE_STORAGE = new InjectionToken("WORKSPACE_STORAGE");
var LocalStorageWorkspaceStorage = class _LocalStorageWorkspaceStorage {
  key;
  constructor(cfg) {
    this.key = cfg.storageKey ?? "workspaceID";
  }
  get() {
    return localStorage.getItem(this.key);
  }
  set(id) {
    localStorage.setItem(this.key, id);
  }
  clear() {
    localStorage.removeItem(this.key);
  }
  static \u0275fac = function LocalStorageWorkspaceStorage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LocalStorageWorkspaceStorage)(i0.\u0275\u0275inject(WORKSPACE_CONFIG));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _LocalStorageWorkspaceStorage,
    factory: _LocalStorageWorkspaceStorage.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(LocalStorageWorkspaceStorage, [{
    type: Injectable
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [WORKSPACE_CONFIG]
    }]
  }], null);
})();
function provideWorkspaceSessionStorage$1(opts) {
  const key = opts.key;
  const mode = opts.mode ?? "session";
  return [{
    provide: WORKSPACE_STORAGE,
    useFactory: () => {
      const bag = mode === "local" ? localStorage : sessionStorage;
      return {
        get: () => bag.getItem(key),
        set: (id) => bag.setItem(key, id),
        clear: () => bag.removeItem(key)
      };
    }
  }];
}
function provideWorkspaceFromGraphql(config = {}) {
  return [{
    provide: WORKSPACE_CONFIG,
    useValue: __spreadValues({
      storageKey: "workspaceID",
      isEmployeeApp: false
    }, config)
  }, {
    provide: WORKSPACE_API,
    useClass: GraphqlWorkspaceApi
  }, {
    provide: WORKSPACE_STORAGE,
    useClass: LocalStorageWorkspaceStorage
  }];
}
var WorkspaceFacade = class _WorkspaceFacade {
  api;
  storage;
  all$ = new BehaviorSubject({
    items: [],
    defaultId: null
  });
  selectedId$ = new BehaviorSubject(null);
  constructor(api, storage) {
    this.api = api;
    this.storage = storage;
    const seed = this.storage.get();
    this.selectedId$.next(seed);
  }
  /** Load from API and decide initial selection (persisted -> defaultId -> single). */
  init() {
    return this.api.listAll().pipe(tap((list) => {
      this.all$.next(list);
      const chosen = pickInitialWorkspaceId(list, this.storage.get());
      if (chosen) {
        this.select(chosen);
      } else {
        this.selectedId$.next(null);
      }
    }), shareReplay(1));
  }
  select(id) {
    this.storage.set(id);
    this.selectedId$.next(id);
    try {
      const list = this.all$.getValue();
      const w = list.items?.find((x) => x.id === id);
      if (w) {
        const count = w.metadata?.accountCount ?? null;
        const total = w.metadata?.totalAmount ?? null;
        const currency = w.metadata?.currency ?? "USD";
        const totalFmt = total != null ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency
        }).format(total) : null;
        if (w.name) sessionStorage.setItem("workspaceName", w.name);
        if (count != null && totalFmt) sessionStorage.setItem("workspaceSubline", `${count} Accounts - ${totalFmt}`);
        try {
          window.dispatchEvent(new CustomEvent("trexis:workspace-selected", {
            detail: {
              id,
              title: w.name ?? w.id,
              subline: count != null && totalFmt ? `${count} Accounts - ${totalFmt}` : ""
            }
          }));
        } catch {
        }
      }
    } catch {
    }
  }
  clear() {
    this.storage.clear();
    this.selectedId$.next(null);
  }
  selectedId() {
    return this.selectedId$.asObservable();
  }
  workspaces() {
    return this.all$.pipe(map((x) => x.items));
  }
  selected() {
    return this.all$.pipe(map((list) => list.items.find((w) => w.id === this.selectedId$.value) ?? null));
  }
  /** Synchronous check for guards & route resolvers */
  hasSelectedSync() {
    return !!(this.selectedId$.value ?? this.storage.get());
  }
  /** Promise that resolves with a selected id or rejects if none */
  ensureSelected() {
    return __async(this, null, function* () {
      const id = this.selectedId$.value ?? this.storage.get();
      if (!id) throw new Error("No workspace selected");
      return id;
    });
  }
  /** Selected workspace as a rich object (derived from list + selectedId). */
  selectedWorkspace() {
    return combineLatest([this.all$.asObservable(), this.selectedId$.asObservable()]).pipe(map(([list, id]) => id ? (list.items ?? []).find((w) => w.id === id) ?? null : null));
  }
  static \u0275fac = function WorkspaceFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkspaceFacade)(i0.\u0275\u0275inject(WORKSPACE_API), i0.\u0275\u0275inject(WORKSPACE_STORAGE));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _WorkspaceFacade,
    factory: _WorkspaceFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(WorkspaceFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Inject,
      args: [WORKSPACE_API]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Inject,
      args: [WORKSPACE_STORAGE]
    }]
  }], null);
})();
var WORKSPACE_STORAGE_CONFIG = new InjectionToken("WORKSPACE_STORAGE_CONFIG");
var DEFAULTS = {
  key: "workspaceID",
  mode: "session"
};
var BrowserWorkspaceStorage = class _BrowserWorkspaceStorage {
  cfg;
  constructor(cfg) {
    this.cfg = __spreadValues(__spreadValues({}, DEFAULTS), cfg ?? {});
  }
  get store() {
    if (typeof window === "undefined") return null;
    return this.cfg.mode === "session" ? window.sessionStorage : window.localStorage;
  }
  get() {
    const s = this.store;
    if (!s) return null;
    const v = s.getItem(this.cfg.key);
    return v && v !== "null" && v !== "undefined" ? v : null;
  }
  set(id) {
    const s = this.store;
    if (!s) return;
    s.setItem(this.cfg.key, id);
  }
  clear() {
    const s = this.store;
    if (!s) return;
    s.removeItem(this.cfg.key);
  }
  static \u0275fac = function BrowserWorkspaceStorage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BrowserWorkspaceStorage)(i0.\u0275\u0275inject(WORKSPACE_STORAGE_CONFIG, 8));
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _BrowserWorkspaceStorage,
    factory: _BrowserWorkspaceStorage.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(BrowserWorkspaceStorage, [{
    type: Injectable
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [WORKSPACE_STORAGE_CONFIG]
    }]
  }], null);
})();
var workspaceSelectedCanMatch$1 = () => {
  const storage = inject(WORKSPACE_STORAGE);
  const router = inject(Router);
  const id = storage.get();
  return id ? true : router.createUrlTree(["/workspaces"]);
};
var landingRedirectCanMatch = () => {
  const storage = inject(WORKSPACE_STORAGE);
  const router = inject(Router);
  const id = storage.get();
  const target = id ? ["/accounts"] : ["/workspaces"];
  return router.createUrlTree(target);
};
var WORKSPACE_REDIRECT_URL = new InjectionToken("WORKSPACE_REDIRECT_URL");
function provideWorkspaceGuard(options) {
  return [{
    provide: WORKSPACE_REDIRECT_URL,
    useValue: options?.redirectUrl ?? "/workspaces"
  }];
}
export {
  BrowserWorkspaceStorage,
  LocalStorageWorkspaceStorage,
  WORKSPACE_API,
  WORKSPACE_CONFIG,
  WORKSPACE_REDIRECT_URL,
  WORKSPACE_STORAGE,
  WorkspaceFacade,
  landingRedirectCanMatch,
  provideWorkspaceFromGraphql,
  provideWorkspaceGuard,
  provideWorkspaceSessionStorage$1 as provideWorkspaceSessionStorage,
  workspaceSelectedCanMatch$1 as workspaceSelectedCanMatch
};
//# sourceMappingURL=_trexis_business_workspace_sdk.d1mJPpcDdw-dev.js.map
