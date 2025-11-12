import {
  __async
} from "./chunk-RVA4KI76.js";

// libs/ui/features/header-ui/src/lib/header-ui/header-ui.component.ts
import { CommonModule } from "@angular/common";
import { Component, ElementRef, ViewChild, ViewEncapsulation, inject, signal } from "@angular/core";
import { BrandLogoComponent, TxbTopbarComponent, TxbIconButtonComponent, TxbCompanyPillComponent, TxbMenuListComponent } from "@trexis/ui-sdk";
import { TxbWorkspacesUiComponent } from "@trexis/ui-features-workspaces-ui";
import { IdentityFacade } from "@trexis/platform-identity-shared-sdk";
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
var _c0 = ["companyWrap"];
function HeaderUiComponent_nav_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "nav", 6)(1, "div", 7, 0)(3, "txb-company-pill", 8);
    i0.\u0275\u0275listener("clicked", function HeaderUiComponent_nav_4_Template_txb_company_pill_clicked_3_listener() {
      i0.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.onCompanyClick());
    })("openChange", function HeaderUiComponent_nav_4_Template_txb_company_pill_openChange_3_listener($event) {
      i0.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.companyOpen.set($event));
    });
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(4, "div", 9)(5, "txb-workspaces-ui", 10);
    i0.\u0275\u0275listener("selectedChange", function HeaderUiComponent_nav_4_Template_txb_workspaces_ui_selectedChange_5_listener($event) {
      i0.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.onWorkspaceSelected($event));
    });
    i0.\u0275\u0275elementEnd()()();
    i0.\u0275\u0275element(6, "txb-icon-button", 11)(7, "txb-icon-button", 12);
    i0.\u0275\u0275elementStart(8, "txb-icon-button", 13)(9, "div", 14)(10, "txb-menu-list", 15);
    i0.\u0275\u0275listener("itemClick", function HeaderUiComponent_nav_4_Template_txb_menu_list_itemClick_10_listener($event) {
      i0.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.onHeaderMenuClick($event));
    });
    i0.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance(3);
    i0.\u0275\u0275property("label", ctx_r1.companyName())("open", ctx_r1.companyOpen());
    i0.\u0275\u0275advance();
    i0.\u0275\u0275classProp("hidden", !ctx_r1.companyOpen());
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275property("icon", ctx_r1.getThemeIcon("mail"))("dot", true);
    i0.\u0275\u0275advance();
    i0.\u0275\u0275property("icon", ctx_r1.getThemeIcon("notifications"))("dot", true);
    i0.\u0275\u0275advance();
    i0.\u0275\u0275property("icon", ctx_r1.getThemeIcon("profile"))("menu", true)("triggerClass", "h-10 w-10 rounded-full hover:bg-surface-100 transition-colors")("panelClass", "w-72");
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275property("items", ctx_r1.menuItems);
  }
}
var HeaderUiComponent = class _HeaderUiComponent {
  facade = inject(IdentityFacade, { optional: true });
  authed = signal(false);
  isNotificationVisible = signal(true);
  bannerText = "This is a sample 120 character body message bacon ipsum dolor amet pork belly t-bone tri-tip, chuck drumstick kevin land";
  companyName = signal("");
  companyOpen = signal(false);
  currentSubline = "2 Accounts - $123,456.11";
  hasWorkspace = signal(false);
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
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _HeaderUiComponent, selectors: [["trexis-header-ui"]], viewQuery: function HeaderUiComponent_Query(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      i0.\u0275\u0275queryRefresh(_t = i0.\u0275\u0275loadQuery()) && (ctx.companyWrap = _t.first);
    }
  }, decls: 5, vars: 3, consts: [["companyWrap", ""], [1, "w-full"], [1, "w-full", 3, "showDefaultBrand", "showDefaultActions"], ["txbBrand", "", 1, "flex", "items-center"], ["variant", "header", "alt", "Brand Logo"], ["txbActions", "", "class", "inline-flex items-center gap-[15px]", 4, "ngIf"], ["txbActions", "", 1, "inline-flex", "items-center", "gap-[15px]"], [1, "relative"], ["ariaLabel", "Company selector", 3, "clicked", "openChange", "label", "open"], [1, "absolute", "right-0", "mt-2", "z-50"], [3, "selectedChange"], ["ariaLabel", "Inbox", 3, "icon", "dot"], ["ariaLabel", "Notifications", "dotColorClass", "bg-error-600", 3, "icon", "dot"], ["ariaLabel", "User profile menu", 3, "icon", "menu", "triggerClass", "panelClass"], ["txbMenu", ""], [3, "itemClick", "items"]], template: function HeaderUiComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275elementStart(0, "div", 1)(1, "txb-topbar", 2)(2, "div", 3);
      i0.\u0275\u0275element(3, "txb-brand-logo", 4);
      i0.\u0275\u0275elementEnd();
      i0.\u0275\u0275template(4, HeaderUiComponent_nav_4_Template, 11, 13, "nav", 5);
      i0.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i0.\u0275\u0275advance();
      i0.\u0275\u0275property("showDefaultBrand", false)("showDefaultActions", false);
      i0.\u0275\u0275advance(3);
      i0.\u0275\u0275property("ngIf", ctx.hasWorkspace());
    }
  }, dependencies: [CommonModule, i1.NgIf, TxbTopbarComponent, BrandLogoComponent, TxbIconButtonComponent, TxbCompanyPillComponent, TxbMenuListComponent, TxbWorkspacesUiComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(HeaderUiComponent, { className: "HeaderUiComponent", filePath: "libs/ui/features/header-ui/src/lib/header-ui/header-ui.component.ts", lineNumber: 15 });
})();
export {
  HeaderUiComponent
};
//# sourceMappingURL=_trexis_ui_features_header_ui.js.map
