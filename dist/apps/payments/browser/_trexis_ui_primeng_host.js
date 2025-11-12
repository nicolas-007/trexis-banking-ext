import {
  Toast,
  ToastModule
} from "./chunk-4S4VWHS6.js";
import "./chunk-MZQYTSRX.js";
import {
  providePrimeNG
} from "./chunk-LP6E7XAW.js";
import "./chunk-MGKVIPYK.js";
import {
  __spreadValues
} from "./chunk-RVA4KI76.js";

// libs/ui/ui-primeng-host/src/lib/provide-ui-primeng-host.ts
import { Injector as Injector3, importProvidersFrom, makeEnvironmentProviders } from "@angular/core";
import { MessageService } from "primeng/api";
import { DialogService, DynamicDialogModule } from "primeng/dynamicdialog";
import { Subject } from "rxjs";
import { UI_DIALOG } from "@trexis/ui-dialog-sdk";
import { UI_TOAST } from "@trexis/ui-toast-sdk";

// libs/ui/ui-primeng-host/src/lib/primeng-dialog-container.component.ts
import { CommonModule } from "@angular/common";
import { Component, Injector, ChangeDetectorRef, ViewEncapsulation } from "@angular/core";
import { DynamicDialogRef, DynamicDialogConfig } from "primeng/dynamicdialog";
import { UI_DIALOG_CONFIG, UI_DIALOG_REF } from "@trexis/ui-dialog-sdk";
import * as i0 from "@angular/core";
import * as i1 from "primeng/dynamicdialog";
import * as i2 from "@angular/common";
function PrimengDialogContainerComponent_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementContainer(0);
  }
}
function PrimengDialogContainerComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementContainerStart(0);
    i0.\u0275\u0275template(1, PrimengDialogContainerComponent_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 4);
    i0.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance();
    i0.\u0275\u0275property("ngComponentOutlet", ctx_r0.headerComponent)("ngComponentOutletInjector", ctx_r0.childInjector);
  }
}
function PrimengDialogContainerComponent_ng_template_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementContainer(0);
  }
}
function PrimengDialogContainerComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275template(0, PrimengDialogContainerComponent_ng_template_2_ng_container_0_Template, 1, 0, "ng-container", 5);
  }
  if (rf & 2) {
    const ctx_r0 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275property("ngIf", ctx_r0.headerTemplate);
  }
}
function PrimengDialogContainerComponent_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementContainer(0);
  }
}
var PrimengDialogContainerComponent = class _PrimengDialogContainerComponent {
  injector;
  pRef;
  pCfg;
  cdr;
  component;
  headerTemplate;
  headerComponent;
  childInjector;
  constructor(injector, pRef, pCfg, cdr) {
    this.injector = injector;
    this.pRef = pRef;
    this.pCfg = pCfg;
    this.cdr = cdr;
    const opts = this.pCfg?.data?.opts ?? {};
    try {
      console.debug("[DD-Container] ctor opts:", opts);
    } catch {
    }
    this.component = opts.content ?? null;
    this.headerTemplate = opts.headerTemplate ?? null;
    this.headerComponent = opts.headerComponent ?? null;
    const uiRef = {
      close: (r) => this.pRef.close(r),
      onClose: this.pRef.onClose
    };
    const providers = [
      ...opts.providers ?? [],
      { provide: UI_DIALOG_REF, useValue: uiRef },
      { provide: UI_DIALOG_CONFIG, useValue: opts }
    ];
    this.childInjector = Injector.create({ providers, parent: this.injector });
    try {
      console.debug("[DD-Container] component:", this.component, "headerComponent:", this.headerComponent);
    } catch {
    }
  }
  ngOnInit() {
    try {
      console.debug("[DD-Container] ngOnInit");
    } catch {
    }
  }
  ngAfterViewInit() {
    try {
      console.debug("[DD-Container] ngAfterViewInit, forcing detectChanges");
    } catch {
    }
    this.cdr.detectChanges();
  }
  static \u0275fac = function PrimengDialogContainerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PrimengDialogContainerComponent)(i0.\u0275\u0275directiveInject(i0.Injector), i0.\u0275\u0275directiveInject(i1.DynamicDialogRef), i0.\u0275\u0275directiveInject(i1.DynamicDialogConfig), i0.\u0275\u0275directiveInject(i0.ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _PrimengDialogContainerComponent, selectors: [["txb-primeng-dialog-container"]], decls: 6, vars: 4, consts: [["templatedHeader", ""], [1, "bg-surface-50", "shadow-lg", "flex", "flex-col", "h-full", "max-w-full"], [4, "ngIf", "ngIfElse"], [1, "flex-grow", "overflow-y-auto", "min-h-0"], [4, "ngComponentOutlet", "ngComponentOutletInjector"], [4, "ngIf"]], template: function PrimengDialogContainerComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275elementStart(0, "div", 1);
      i0.\u0275\u0275template(1, PrimengDialogContainerComponent_ng_container_1_Template, 2, 2, "ng-container", 2)(2, PrimengDialogContainerComponent_ng_template_2_Template, 1, 1, "ng-template", null, 0, i0.\u0275\u0275templateRefExtractor);
      i0.\u0275\u0275elementStart(4, "div", 3);
      i0.\u0275\u0275template(5, PrimengDialogContainerComponent_ng_container_5_Template, 1, 0, "ng-container", 4);
      i0.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const templatedHeader_r2 = i0.\u0275\u0275reference(3);
      i0.\u0275\u0275advance();
      i0.\u0275\u0275property("ngIf", ctx.headerComponent)("ngIfElse", templatedHeader_r2);
      i0.\u0275\u0275advance(4);
      i0.\u0275\u0275property("ngComponentOutlet", ctx.component)("ngComponentOutletInjector", ctx.childInjector);
    }
  }, dependencies: [CommonModule, i2.NgComponentOutlet, i2.NgIf], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(PrimengDialogContainerComponent, { className: "PrimengDialogContainerComponent", filePath: "libs/ui/ui-primeng-host/src/lib/primeng-dialog-container.component.ts", lineNumber: 25 });
})();

// libs/ui/ui-primeng-host/src/lib/provide-ui-primeng-host.ts
function provideUiPrimengHost() {
  return makeEnvironmentProviders([
    providePrimeNG(),
    importProvidersFrom(DynamicDialogModule),
    MessageService,
    DialogService,
    {
      provide: UI_TOAST,
      deps: [MessageService],
      useFactory: (messages) => ({
        add: (m) => {
          const pMsg = __spreadValues({}, m);
          if (m.link) {
            pMsg.data = { link: m.link };
          }
          messages.add(pMsg);
        },
        clear: (key) => messages.clear(key)
      })
    },
    {
      provide: UI_DIALOG,
      deps: [DialogService, Injector3],
      useFactory: (dialogs, _root) => ({
        open(opts) {
          const styleClass = Array.isArray(opts.styleClass) ? opts.styleClass.join(" ") : opts.styleClass || "";
          const ref = dialogs.open(PrimengDialogContainerComponent, {
            data: { opts },
            modal: opts.modal,
            dismissableMask: opts.dismissableMask,
            closable: opts.closable,
            showHeader: opts.showHeader,
            appendTo: opts.appendTo,
            baseZIndex: opts.baseZIndex,
            styleClass,
            contentStyle: opts.contentStyle
          });
          const hasOnClose = !!ref?.onClose;
          if (!ref || !hasOnClose) {
            const done$ = new Subject();
            done$.complete();
            return {
              close: (_) => {
              },
              onClose: done$.asObservable()
            };
          }
          return {
            close: (r) => ref.close(r),
            onClose: ref.onClose
          };
        }
      })
    }
  ]);
}

// libs/ui/ui-primeng-host/src/lib/primeng-toast-host.component.ts
import { CommonModule as CommonModule2 } from "@angular/common";
import { ChangeDetectionStrategy, Component as Component2, Inject, ViewEncapsulation as ViewEncapsulation2 } from "@angular/core";
import { TXB_TOAST_CONFIG } from "@trexis/ui-toast-sdk";
import * as i02 from "@angular/core";
import * as i12 from "@angular/common";
import * as i3 from "primeng/api";
var _c0 = () => ({ width: "92vw" });
var _c1 = () => ({ width: "96vw" });
var _c2 = () => ({ width: "98vw" });
var _c3 = (a0, a1, a2) => ({ "960px": a0, "640px": a1, "480px": a2 });
function PrimengToastHostComponent_ng_template_1_a_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "a", 9);
    i02.\u0275\u0275listener("click", function PrimengToastHostComponent_ng_template_1_a_6_Template_a_click_0_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const msg_r2 = i02.\u0275\u0275nextContext().$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.onLink($event, msg_r2));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const msg_r2 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(msg_r2.data.link.label || "Details");
  }
}
function PrimengToastHostComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
    i02.\u0275\u0275element(2, "i", 4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div", 5)(4, "p", 6);
    i02.\u0275\u0275element(5, "span", 7);
    i02.\u0275\u0275template(6, PrimengToastHostComponent_ng_template_1_a_6_Template, 2, 1, "a", 8);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const msg_r2 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("ngClass", ctx_r2.iconClass(msg_r2));
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275property("innerHTML", msg_r2.detail, i02.\u0275\u0275sanitizeHtml);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("ngIf", msg_r2.data == null ? null : msg_r2.data.link);
  }
}
var PrimengToastHostComponent = class _PrimengToastHostComponent {
  cfg;
  constructor(cfg) {
    this.cfg = cfg;
  }
  iconClass(msg) {
    switch (msg.severity) {
      case "error":
        return "pi pi-times-circle";
      case "success":
        return "pi pi-check-circle";
      case "info":
        return "pi pi-info-circle";
      case "warn":
        return "pi pi-exclamation-triangle";
      default:
        return "pi pi-bell";
    }
  }
  onLink(ev, msg) {
    ev.preventDefault();
    msg.data?.link?.action?.(msg);
  }
  static \u0275fac = function PrimengToastHostComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PrimengToastHostComponent)(i02.\u0275\u0275directiveInject(TXB_TOAST_CONFIG));
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _PrimengToastHostComponent, selectors: [["txb-primeng-toast-host"]], hostAttrs: [1, "block"], decls: 2, vars: 12, consts: [[3, "key", "position", "baseZIndex", "styleClass", "breakpoints"], ["pTemplate", "message"], ["role", "alert", "aria-live", "assertive", 1, "pointer-events-auto", "flex", "items-center", "gap-2.5", "p-3", "w-full"], ["aria-hidden", "true", 1, "w-5", "h-5", "grid", "place-items-center", "flex-none"], [1, "text-base", 3, "ngClass"], [1, "flex-1"], [1, "text-sm"], [3, "innerHTML"], ["href", "", "class", "ml-1 underline hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2", 3, "click", 4, "ngIf"], ["href", "", 1, "ml-1", "underline", "hover:opacity-80", "focus:outline-none", "focus-visible:ring-2", "focus-visible:ring-offset-2", 3, "click"]], template: function PrimengToastHostComponent_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "p-toast", 0);
      i02.\u0275\u0275template(1, PrimengToastHostComponent_ng_template_1_Template, 7, 3, "ng-template", 1);
      i02.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      let tmp_1_0;
      let tmp_2_0;
      i02.\u0275\u0275property("key", (tmp_0_0 = ctx.cfg.key) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : "txb")("position", (tmp_1_0 = ctx.cfg.position) !== null && tmp_1_0 !== void 0 ? tmp_1_0 : "top-center")("baseZIndex", (tmp_2_0 = ctx.cfg.baseZIndex) !== null && tmp_2_0 !== void 0 ? tmp_2_0 : 1e4)("styleClass", "w-[800px] p-3")("breakpoints", i02.\u0275\u0275pureFunction3(8, _c3, i02.\u0275\u0275pureFunction0(5, _c0), i02.\u0275\u0275pureFunction0(6, _c1), i02.\u0275\u0275pureFunction0(7, _c2)));
    }
  }, dependencies: [CommonModule2, i12.NgClass, i12.NgIf, ToastModule, Toast, i3.PrimeTemplate], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(PrimengToastHostComponent, { className: "PrimengToastHostComponent", filePath: "libs/ui/ui-primeng-host/src/lib/primeng-toast-host.component.ts", lineNumber: 40 });
})();
export {
  PrimengToastHostComponent,
  provideUiPrimengHost
};
//# sourceMappingURL=_trexis_ui_primeng_host.js.map
