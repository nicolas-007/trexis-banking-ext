import {
  __async
} from "./chunk-Y5RQAIA6.js";

// apps/ui-header/src/app/header.component.ts
import { CommonModule as CommonModule3 } from "@angular/common";
import { Component as Component3, ViewEncapsulation as ViewEncapsulation3 } from "@angular/core";

// libs/ui/features/header-ui/src/lib/header-ui/header-ui.component.ts
import { CommonModule as CommonModule2 } from "@angular/common";
import { Component as Component2, ElementRef, ViewChild, ViewEncapsulation as ViewEncapsulation2, inject as inject2, signal as signal2 } from "@angular/core";
import { BrandLogoComponent, TxbTopbarComponent, TxbIconButtonComponent, TxbCompanyPillComponent, TxbMenuListComponent } from "@trexis/ui-sdk";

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

// libs/ui/features/header-ui/src/lib/header-ui/header-ui.component.ts
import { IdentityFacade } from "@trexis/platform-identity-shared-sdk";
import * as i02 from "@angular/core";
import * as i1 from "@angular/common";
var _c0 = ["companyWrap"];
function HeaderUiComponent_nav_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "nav", 6)(1, "div", 7, 0)(3, "txb-company-pill", 8);
    i02.\u0275\u0275listener("clicked", function HeaderUiComponent_nav_4_Template_txb_company_pill_clicked_3_listener() {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.onCompanyClick());
    })("openChange", function HeaderUiComponent_nav_4_Template_txb_company_pill_openChange_3_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.companyOpen.set($event));
    });
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "div", 9)(5, "txb-workspaces-ui", 10);
    i02.\u0275\u0275listener("selectedChange", function HeaderUiComponent_nav_4_Template_txb_workspaces_ui_selectedChange_5_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.onWorkspaceSelected($event));
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275element(6, "txb-icon-button", 11)(7, "txb-icon-button", 12);
    i02.\u0275\u0275elementStart(8, "txb-icon-button", 13)(9, "div", 14)(10, "txb-menu-list", 15);
    i02.\u0275\u0275listener("itemClick", function HeaderUiComponent_nav_4_Template_txb_menu_list_itemClick_10_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.onHeaderMenuClick($event));
    });
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275property("label", ctx_r1.companyName())("open", ctx_r1.companyOpen());
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classProp("hidden", !ctx_r1.companyOpen());
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("icon", ctx_r1.getThemeIcon("mail"))("dot", true);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("icon", ctx_r1.getThemeIcon("notifications"))("dot", true);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("icon", ctx_r1.getThemeIcon("profile"))("menu", true)("triggerClass", "h-10 w-10 rounded-full hover:bg-surface-100 transition-colors")("panelClass", "w-72");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("items", ctx_r1.menuItems);
  }
}
var HeaderUiComponent = class _HeaderUiComponent {
  facade = inject2(IdentityFacade, { optional: true });
  authed = signal2(false);
  isNotificationVisible = signal2(true);
  bannerText = "This is a sample 120 character body message bacon ipsum dolor amet pork belly t-bone tri-tip, chuck drumstick kevin land";
  companyName = signal2("");
  companyOpen = signal2(false);
  currentSubline = "2 Accounts - $123,456.11";
  hasWorkspace = signal2(false);
  companyWrap;
  menuItems = [
    { label: "My Profile", chevron: true, trailingIconUrl: "/assets/trexis/icons/ui-chevron-right.svg", routerLink: "/user/profile-settings" },
    { label: "Company Profile", chevron: true, trailingIconUrl: "/assets/trexis/icons/ui-chevron-right.svg", routerLink: "/user/profile-settings" },
    { label: "Security", chevron: true, trailingIconUrl: "/assets/trexis/icons/ui-chevron-right.svg" },
    { label: "Log Out", chevron: true, trailingIconUrl: "/assets/trexis/icons/ui-chevron-right.svg" }
  ];
  get identity() {
    return this.facade ?? window.__trexis_identity_client__;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const id = this.identity;
      if (id) {
        yield id.initDone;
        this.authed.set(yield id.isAuthenticated());
      }
      window.addEventListener("trexis:workspace-selected", (e) => {
        const detail = e?.detail;
        if (!detail)
          return;
        this.companyName.set(detail.title);
        this.currentSubline = detail.subline || this.currentSubline;
        this.hasWorkspace.set(true);
      });
      try {
        const ws = sessionStorage.getItem("workspaceID");
        if (ws)
          this.hasWorkspace.set(true);
      } catch {
      }
    });
  }
  ngOnDestroy() {
  }
  getThemeIcon(iconKey) {
    const varName = `--ds-icon-${iconKey}`;
    const iconClass = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    return iconClass || "pi pi-question";
  }
  onCompanyClick() {
  }
  onHeaderMenuClick(item) {
    if (item.label === "Log Out") {
      this.identity?.logout();
    }
  }
  onWorkspaceSelected(opt) {
    this.companyName.set(opt.title);
    this.currentSubline = `${opt.accountCount} Accounts - ${opt.totalAmount}`;
    this.hasWorkspace.set(true);
  }
  static \u0275fac = function HeaderUiComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeaderUiComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _HeaderUiComponent, selectors: [["trexis-header-ui"]], viewQuery: function HeaderUiComponent_Query(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      i02.\u0275\u0275queryRefresh(_t = i02.\u0275\u0275loadQuery()) && (ctx.companyWrap = _t.first);
    }
  }, decls: 5, vars: 3, consts: [["companyWrap", ""], [1, "w-full"], [1, "w-full", 3, "showDefaultBrand", "showDefaultActions"], ["txbBrand", "", 1, "flex", "items-center"], ["variant", "header", "alt", "Brand Logo"], ["txbActions", "", "class", "inline-flex items-center gap-[15px]", 4, "ngIf"], ["txbActions", "", 1, "inline-flex", "items-center", "gap-[15px]"], [1, "relative"], ["ariaLabel", "Company selector", 3, "clicked", "openChange", "label", "open"], [1, "absolute", "right-0", "mt-2", "z-50"], [3, "selectedChange"], ["ariaLabel", "Inbox", 3, "icon", "dot"], ["ariaLabel", "Notifications", "dotColorClass", "bg-error-600", 3, "icon", "dot"], ["ariaLabel", "User profile menu", 3, "icon", "menu", "triggerClass", "panelClass"], ["txbMenu", ""], [3, "itemClick", "items"]], template: function HeaderUiComponent_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "div", 1)(1, "txb-topbar", 2)(2, "div", 3);
      i02.\u0275\u0275element(3, "txb-brand-logo", 4);
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275template(4, HeaderUiComponent_nav_4_Template, 11, 13, "nav", 5);
      i02.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i02.\u0275\u0275advance();
      i02.\u0275\u0275property("showDefaultBrand", false)("showDefaultActions", false);
      i02.\u0275\u0275advance(3);
      i02.\u0275\u0275property("ngIf", ctx.hasWorkspace());
    }
  }, dependencies: [CommonModule2, i1.NgIf, TxbTopbarComponent, BrandLogoComponent, TxbIconButtonComponent, TxbCompanyPillComponent, TxbMenuListComponent, TxbWorkspacesUiComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(HeaderUiComponent, { className: "HeaderUiComponent", filePath: "libs/ui/features/header-ui/src/lib/header-ui/header-ui.component.ts", lineNumber: 15 });
})();

// apps/ui-header/src/app/header.component.ts
import * as i03 from "@angular/core";
var HeaderComponent = class _HeaderComponent {
  static \u0275fac = function HeaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeaderComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _HeaderComponent, selectors: [["ui-header"]], decls: 2, vars: 0, template: function HeaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275elementStart(0, "trexis-header-ui");
      i03.\u0275\u0275element(1, "trexis-header-ui");
      i03.\u0275\u0275elementEnd();
    }
  }, dependencies: [CommonModule3, HeaderUiComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(HeaderComponent, { className: "HeaderComponent", filePath: "apps/ui-header/src/app/header.component.ts", lineNumber: 12 });
})();
export {
  HeaderComponent
};
//# sourceMappingURL=Header.js.map
