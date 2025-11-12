import "./chunk-RVA4KI76.js";

// libs/ui/features/workspaces-ui/src/lib/workspaces-ui/workspaces-ui.component.ts
import { Component, ViewEncapsulation, inject, signal, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TxbContextSwitcherComponent } from "@trexis/ui-sdk";
import { Router } from "@angular/router";
import { WorkspaceFacade } from "@trexis/business-workspace-sdk";
import * as i0 from "@angular/core";
function toOption(w) {
  const count = w.metadata?.accountCount ?? 0;
  const total = w.metadata?.totalAmount ?? 0;
  const currency = w.metadata?.currency ?? "USD";
  return {
    id: w.id,
    title: w.name ?? w.id,
    accountCount: count,
    totalAmount: new Intl.NumberFormat("en-US", { style: "currency", currency }).format(total)
  };
}
var TxbWorkspacesUiComponent = class _TxbWorkspacesUiComponent {
  facade = inject(WorkspaceFacade);
  router = inject(Router);
  options = signal([]);
  selectedId = signal(null);
  currentTitle = signal("All Accounts");
  currentSubline = signal("");
  loading = signal(true);
  /** Bubbles the user's selection to host (e.g., header) so it can update labels */
  selectedChange = new EventEmitter();
  ngOnInit() {
    this.facade.init().subscribe({ complete: () => this.loading.set(false) });
    this.facade.workspaces().subscribe((list) => {
      this.options.set(list.map(toOption));
      const sel = this.selectedId();
      if (sel) {
        const w = list.find((x) => x.id === sel);
        if (w) {
          this.currentTitle.set(w.name ?? w.id);
          const count = w.metadata?.accountCount ?? 0;
          const total = w.metadata?.totalAmount ?? 0;
          const currency = w.metadata?.currency ?? "USD";
          const totalFmt = new Intl.NumberFormat("en-US", { style: "currency", currency }).format(total);
          this.currentSubline.set(`${count} Accounts - ${totalFmt}`);
        }
      }
    });
    this.facade.selectedId().subscribe((id) => this.selectedId.set(id));
    this.facade.selectedWorkspace().subscribe((w) => {
      if (!w) {
        this.currentTitle.set("All Accounts");
        this.currentSubline.set("");
        return;
      }
      this.currentTitle.set(w.name ?? w.id);
      const count = w.metadata?.accountCount ?? 0;
      const total = w.metadata?.totalAmount ?? 0;
      const currency = w.metadata?.currency ?? "USD";
      const totalFmt = new Intl.NumberFormat("en-US", { style: "currency", currency }).format(total);
      this.currentSubline.set(`${count} Accounts - ${totalFmt}`);
    });
  }
  onSelect(workspaceId) {
    this.facade.select(workspaceId);
    const opt = this.options().find((o) => o.id === workspaceId);
    if (opt)
      this.selectedChange.emit(opt);
    const url = this.router.url || "";
    if (url.startsWith("/accounts")) {
      this.router.navigateByUrl("/workspaces", { skipLocationChange: true }).then(() => {
        this.router.navigateByUrl("/accounts");
      });
    } else {
      this.router.navigateByUrl("/accounts");
    }
  }
  onConfigure() {
    this.router.navigateByUrl("/settings");
  }
  static \u0275fac = function TxbWorkspacesUiComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbWorkspacesUiComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _TxbWorkspacesUiComponent, selectors: [["txb-workspaces-ui"]], outputs: { selectedChange: "selectedChange" }, decls: 1, vars: 5, consts: [[3, "selectedChange", "configure", "options", "selectedId", "headerTitle", "headerSubline", "loading"]], template: function TxbWorkspacesUiComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275elementStart(0, "txb-context-switcher", 0);
      i0.\u0275\u0275listener("selectedChange", function TxbWorkspacesUiComponent_Template_txb_context_switcher_selectedChange_0_listener($event) {
        return ctx.onSelect($event);
      })("configure", function TxbWorkspacesUiComponent_Template_txb_context_switcher_configure_0_listener() {
        return ctx.onConfigure();
      });
      i0.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i0.\u0275\u0275property("options", ctx.options())("selectedId", ctx.selectedId())("headerTitle", ctx.currentTitle())("headerSubline", ctx.currentSubline())("loading", ctx.loading());
    }
  }, dependencies: [CommonModule, TxbContextSwitcherComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(TxbWorkspacesUiComponent, { className: "TxbWorkspacesUiComponent", filePath: "libs/ui/features/workspaces-ui/src/lib/workspaces-ui/workspaces-ui.component.ts", lineNumber: 32 });
})();
export {
  TxbWorkspacesUiComponent
};
//# sourceMappingURL=_trexis_ui_features_workspaces_ui.js.map
