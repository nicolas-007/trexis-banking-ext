import "./chunk-Y5RQAIA6.js";

// apps/ui-sidebar/src/app/sidebar.component.ts
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output, ViewEncapsulation, signal, inject } from "@angular/core";
import { Router } from "@angular/router";
import { TxbLeftNavComponent } from "@trexis/ui-sdk";
import { EntitlementsStore } from "@trexis/platform-foundation-entitlements-sdk";
import { FeatureFlagsFacade } from "@trexis/platform-foundation-feature-flags-sdk";
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
var SidebarComponent = class _SidebarComponent {
  router;
  entitlements = inject(EntitlementsStore);
  flags = inject(FeatureFlagsFacade);
  items = [
    {
      id: "accounts",
      label: "ACCOUNTS",
      iconCssVar: "--ds-icon-accounts",
      route: "/accounts",
      exact: true,
      entitlement: "DASHBOARD.read.ACCOUNT.ManageAccount",
      flag: "manage-accounts"
    },
    {
      id: "move-money",
      label: "MOVE MONEY",
      iconCssVar: "--ds-icon-move-money",
      route: "/payments/move-money",
      exact: true,
      entitlement: "MONEY_MOVEMENT.create.ACCOUNT.InternalTransfer OR MONEY_MOVEMENT.read.ACCOUNT.InternalTransfer",
      flag: "move-money-internal-transfer"
    },
    {
      id: "contact",
      label: "CONTACT",
      iconCssVar: "--ds-icon-contact",
      route: "/contact",
      exact: true
    },
    {
      id: "more",
      label: "MORE",
      icon: "pi pi-bars",
      route: "/more",
      exact: true,
      entitlement: "SELF_SERVICE.read.ENTITY.ManageStatements OR ADMINISTRATION.read.USER.UserManagement",
      flag: "self-service"
    }
  ];
  itemSelected = new EventEmitter();
  _activeIndex = signal(0);
  activeIndex = () => this._activeIndex();
  select(i, item) {
    this._activeIndex.set(i);
    this.itemSelected.emit({ index: i, item });
  }
  constructor(router) {
    this.router = router;
  }
  leftNavItems() {
    return this.items.filter((i) => (i.id || "").toLowerCase() !== "more").filter((i) => !i.entitlement || this.entitlements.has(i.entitlement)).filter((i) => !i.flag || this.flags.isEnabledSnapshot(i.flag, true)).map((item, idx) => ({
      id: item.id || item.label,
      label: item.label,
      icon: this.resolveIconUrl(item),
      isActive: idx === this.activeIndex(),
      bgClass: idx === this.activeIndex() ? "bg-surface-50" : "bg-white",
      textClass: idx === this.activeIndex() ? "text-text-primary" : "text-text-secondary"
    }));
  }
  onLeftNavItem(item) {
    const idx = this.items.findIndex((i) => (i.id || i.label) === item.id);
    if (idx >= 0) {
      this.select(idx, this.items[idx]);
      const route = this.items[idx].route;
      if (route)
        this.router.navigateByUrl(route);
    }
  }
  showMore() {
    const more = this.items.find((i) => (i.id || "").toLowerCase() === "more");
    if (!more)
      return false;
    if (more.entitlement && !this.entitlements.has(more.entitlement))
      return false;
    if (more.flag && !this.flags.isEnabledSnapshot(more.flag, true))
      return false;
    return true;
  }
  onLeftNavMore() {
    const more = this.items.find((i) => (i.id || "").toLowerCase() === "more");
    if (more?.route)
      this.router.navigateByUrl(more.route);
  }
  resolveIconUrl(item) {
    if (item.iconUrl)
      return item.iconUrl;
    if (item.iconCssVar) {
      const v = getComputedStyle(document.documentElement).getPropertyValue(item.iconCssVar).trim();
      const m = v.match(/url\(("|')?(.*?)(\1)\)/);
      if (m)
        return m[2];
    }
    return "";
  }
  static \u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SidebarComponent)(i0.\u0275\u0275directiveInject(i1.Router));
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["ui-sidebar"]], inputs: { items: "items" }, outputs: { itemSelected: "itemSelected" }, decls: 2, vars: 2, consts: [[1, "border-r", "border-gray-200", "min-h-full"], [3, "itemClick", "moreClick", "navItems", "showMore"]], template: function SidebarComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275elementStart(0, "div", 0)(1, "txb-left-nav", 1);
      i0.\u0275\u0275listener("itemClick", function SidebarComponent_Template_txb_left_nav_itemClick_1_listener($event) {
        return ctx.onLeftNavItem($event);
      })("moreClick", function SidebarComponent_Template_txb_left_nav_moreClick_1_listener() {
        return ctx.onLeftNavMore();
      });
      i0.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i0.\u0275\u0275advance();
      i0.\u0275\u0275property("navItems", ctx.leftNavItems())("showMore", ctx.showMore());
    }
  }, dependencies: [CommonModule, TxbLeftNavComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "apps/ui-sidebar/src/app/sidebar.component.ts", lineNumber: 42 });
})();
export {
  SidebarComponent
};
//# sourceMappingURL=Sidebar.js.map
