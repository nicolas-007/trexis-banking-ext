import {
  Skeleton
} from "./chunk-VRM2TC26.js";
import "./chunk-MZQYTSRX.js";
import "./chunk-LP6E7XAW.js";
import "./chunk-MGKVIPYK.js";
import {
  __spreadValues
} from "./chunk-RVA4KI76.js";

// libs/ui/features/sub-header-ui/src/lib/subheader.tokens.ts
import { InjectionToken, makeEnvironmentProviders } from "@angular/core";
var TXB_SUBHEADER_REGISTRIES = new InjectionToken("TXB_SUBHEADER_REGISTRIES", { factory: () => [] });
function mergeRegistries(regs) {
  return Object.assign({}, ...regs);
}
function provideSubheaderRegistry(registry) {
  return makeEnvironmentProviders([
    { provide: TXB_SUBHEADER_REGISTRIES, useValue: registry, multi: true }
  ]);
}

// libs/ui/features/sub-header-ui/src/lib/subheader-host.component.ts
import { CommonModule as CommonModule3 } from "@angular/common";
import { Component as Component3, EnvironmentInjector as EnvironmentInjector2, ViewEncapsulation as ViewEncapsulation2, ChangeDetectionStrategy as ChangeDetectionStrategy3, inject as inject2 } from "@angular/core";
import { Router, NavigationEnd } from "@angular/router";
import { filter, startWith, map, distinctUntilChanged, switchMap, of, isObservable, from, combineLatest, tap } from "rxjs";

// libs/ui/features/sub-header-ui/src/lib/subheader-renderer.component.ts
import { CommonModule } from "@angular/common";
import { Component, Input, ViewChild, ViewContainerRef, EnvironmentInjector, inject, ChangeDetectionStrategy } from "@angular/core";
import * as i0 from "@angular/core";
var _c0 = ["vc"];
function TxbSubheaderRendererComponent_ng_template_0_Template(rf, ctx) {
}
var TxbSubheaderRendererComponent = class _TxbSubheaderRendererComponent {
  component;
  props = {};
  vc;
  env = inject(EnvironmentInjector);
  ref;
  ngOnChanges(_c) {
    this.render();
  }
  render() {
    this.vc.clear();
    this.ref?.destroy();
    if (!this.component)
      return;
    this.ref = this.vc.createComponent(this.component, { environmentInjector: this.env });
    Object.assign(this.ref.instance, this.props);
    this.ref.changeDetectorRef.detectChanges();
  }
  ngOnDestroy() {
    this.ref?.destroy();
  }
  static \u0275fac = function TxbSubheaderRendererComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbSubheaderRendererComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _TxbSubheaderRendererComponent, selectors: [["txb-subheader-renderer"]], viewQuery: function TxbSubheaderRendererComponent_Query(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275viewQuery(_c0, 7, ViewContainerRef);
    }
    if (rf & 2) {
      let _t;
      i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.vc = _t.first);
    }
  }, inputs: { component: "component", props: "props" }, features: [i0.\u0275\u0275NgOnChangesFeature], decls: 2, vars: 0, consts: [["vc", ""]], template: function TxbSubheaderRendererComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275template(0, TxbSubheaderRendererComponent_ng_template_0_Template, 0, 0, "ng-template", null, 0, i0.\u0275\u0275templateRefExtractor);
    }
  }, dependencies: [CommonModule], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(TxbSubheaderRendererComponent, { className: "TxbSubheaderRendererComponent", filePath: "libs/ui/features/sub-header-ui/src/lib/subheader-renderer.component.ts", lineNumber: 14 });
})();

// libs/ui/features/sub-header-ui/src/lib/subheader-skeleton.component.ts
import { CommonModule as CommonModule2 } from "@angular/common";
import { Component as Component2, ChangeDetectionStrategy as ChangeDetectionStrategy2, ViewEncapsulation } from "@angular/core";
import * as i02 from "@angular/core";
var TxbSubheaderSkeletonComponent = class _TxbSubheaderSkeletonComponent {
  static \u0275fac = function TxbSubheaderSkeletonComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbSubheaderSkeletonComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _TxbSubheaderSkeletonComponent, selectors: [["txb-subheader-skeleton"]], decls: 11, vars: 0, consts: [[1, "w-full", "border-b", "border-transparent"], [1, "mx-auto", "max-w-[1280px]", "px-3", "sm:px-4", "md:px-6", "lg:px-8", "py-8", "md:py-10"], ["aria-busy", "true", 1, "flex", "items-center", "justify-between", "gap-6"], [1, "flex-1", "min-w-0"], [1, "flex", "flex-col", "gap-3"], ["width", "35rem", "height", "3rem"], ["width", "24rem", "height", "2rem"], [1, "mt-2"], ["width", "26rem", "height", "1.25rem"], [1, "shrink-0", "hidden", "sm:block"], ["width", "16rem", "height", "4.5rem"]], template: function TxbSubheaderSkeletonComponent_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
      i02.\u0275\u0275element(5, "p-skeleton", 5)(6, "p-skeleton", 6);
      i02.\u0275\u0275elementStart(7, "div", 7);
      i02.\u0275\u0275element(8, "p-skeleton", 8);
      i02.\u0275\u0275elementEnd()()();
      i02.\u0275\u0275elementStart(9, "div", 9);
      i02.\u0275\u0275element(10, "p-skeleton", 10);
      i02.\u0275\u0275elementEnd()()()();
    }
  }, dependencies: [CommonModule2, Skeleton], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(TxbSubheaderSkeletonComponent, { className: "TxbSubheaderSkeletonComponent", filePath: "libs/ui/features/sub-header-ui/src/lib/subheader-skeleton.component.ts", lineNumber: 35 });
})();

// libs/ui/features/sub-header-ui/src/lib/subheader-host.component.ts
import * as i03 from "@angular/core";
import * as i1 from "@angular/common";
function TxbSubheaderHostComponent_txb_subheader_renderer_0_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275element(0, "txb-subheader-renderer", 1);
  }
  if (rf & 2) {
    const state_r1 = ctx.ngIf;
    i03.\u0275\u0275property("component", state_r1 == null ? null : state_r1.component)("props", state_r1 == null ? null : state_r1.props);
  }
}
var TxbSubheaderHostComponent = class _TxbSubheaderHostComponent {
  router = inject2(Router);
  env = inject2(EnvironmentInjector2);
  registries = inject2(TXB_SUBHEADER_REGISTRIES);
  registry = mergeRegistries(this.registries);
  /** cache remote-loaded components by key */
  componentCache = /* @__PURE__ */ new Map();
  /** Emits { component, props } or null */
  vm = this.router.events.pipe(filter((e) => e instanceof NavigationEnd), startWith(null), map(() => this.pickSubheaderFromTree(this.router.routerState.snapshot.root)), distinctUntilChanged((a, b) => a.key === b.key && JSON.stringify(a.props) === JSON.stringify(b.props)), switchMap(({ key, props }) => this.resolveEntry(key, props)));
  /** Find nearest (deepest → upwards) snapshot that has a subheader key */
  pickSubheaderFromTree(root) {
    let node = root;
    let deepest = root;
    while (deepest.firstChild)
      deepest = deepest.firstChild;
    node = deepest;
    while (node) {
      const key = node.data?.["subheader"];
      if (key) {
        return { key, props: node.data?.["subheaderProps"] };
      }
      node = node.parent || null;
    }
    return {};
  }
  resolveEntry(key, override) {
    if (!key)
      return of(null);
    const entry = this.registry[key];
    if (!entry) {
      console.warn(`[SubheaderHost] No registry entry found for key "${key}". Available:`, Object.keys(this.registry));
      return of(null);
    }
    const skeletonCmp = entry.skeleton ?? TxbSubheaderSkeletonComponent;
    const cmp$ = this.loadComponent(entry, key);
    const props$ = this.loadProps(entry);
    return combineLatest([cmp$, props$]).pipe(map(([cmp, props]) => ({
      component: cmp ?? skeletonCmp,
      props: __spreadValues(__spreadValues({}, props ?? {}), override ?? {})
    })), startWith({ component: skeletonCmp, props: {} }));
  }
  loadComponent(entry, key) {
    if (entry.component)
      return of(entry.component);
    const cached = this.componentCache.get(key);
    if (cached)
      return of(cached);
    if (entry.loadComponent) {
      return from(entry.loadComponent()).pipe(tap((type) => this.componentCache.set(key, type)));
    }
    return of(TxbSubheaderSkeletonComponent);
  }
  loadProps(entry) {
    if (!entry.resolve)
      return of({});
    if (typeof entry.resolve === "function") {
      const out = entry.resolve(this.env);
      if (isObservable(out))
        return out;
      if (out && typeof out.then === "function")
        return from(out);
      return of(out);
    }
    return of(entry.resolve);
  }
  static \u0275fac = function TxbSubheaderHostComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbSubheaderHostComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _TxbSubheaderHostComponent, selectors: [["txb-subheader-host"]], decls: 2, vars: 3, consts: [[3, "component", "props", 4, "ngIf"], [3, "component", "props"]], template: function TxbSubheaderHostComponent_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275template(0, TxbSubheaderHostComponent_txb_subheader_renderer_0_Template, 1, 2, "txb-subheader-renderer", 0);
      i03.\u0275\u0275pipe(1, "async");
    }
    if (rf & 2) {
      i03.\u0275\u0275property("ngIf", i03.\u0275\u0275pipeBind1(1, 1, ctx.vm));
    }
  }, dependencies: [CommonModule3, i1.NgIf, i1.AsyncPipe, TxbSubheaderRendererComponent], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(TxbSubheaderHostComponent, { className: "TxbSubheaderHostComponent", filePath: "libs/ui/features/sub-header-ui/src/lib/subheader-host.component.ts", lineNumber: 26 });
})();
export {
  TXB_SUBHEADER_REGISTRIES,
  TxbSubheaderHostComponent,
  TxbSubheaderRendererComponent,
  TxbSubheaderSkeletonComponent,
  mergeRegistries,
  provideSubheaderRegistry
};
//# sourceMappingURL=_trexis_ui_features_sub_header_ui.js.map
