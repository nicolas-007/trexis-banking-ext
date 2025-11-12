import {
  __async
} from "./chunk-RVA4KI76.js";

// libs/ui/tenants/zifi/ui-accounts-transactions/src/lib/zifi-accounts-transactions-widget.component.ts
import { Component, inject, signal } from "@angular/core";
import { CommonModule, DecimalPipe } from "@angular/common";
import { AccountsTransactionsFacade } from "@trexis/business-accounts-transactions-sdk";
import { WorkspaceFacade } from "@trexis/business-workspace-sdk";
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
function ZifiAccountsTransactionsWidgetComponent_li_11_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "li", 11)(1, "div")(2, "div", 12);
    i0.\u0275\u0275text(3);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(4, "div", 13);
    i0.\u0275\u0275text(5);
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(6, "div", 14)(7, "div", 15);
    i0.\u0275\u0275text(8);
    i0.\u0275\u0275pipe(9, "number");
    i0.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r1 = ctx.$implicit;
    i0.\u0275\u0275advance(3);
    i0.\u0275\u0275textInterpolate(a_r1.title || a_r1.id);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(a_r1.maskedNumber || "****");
    i0.\u0275\u0275advance(3);
    i0.\u0275\u0275textInterpolate1(" ", i0.\u0275\u0275pipeBind2(9, 3, a_r1.balances == null ? null : a_r1.balances.available, "1.2-2"), " USD ");
  }
}
var ZifiAccountsTransactionsWidgetComponent = class _ZifiAccountsTransactionsWidgetComponent {
  facade = inject(AccountsTransactionsFacade);
  workspace = inject(WorkspaceFacade);
  accounts = signal([]);
  ngOnInit() {
    return __async(this, null, function* () {
      const workspaceId = yield new Promise((resolve) => {
        this.workspace.selectedId().subscribe((id) => resolve(id));
      });
      if (!workspaceId) {
        console.warn("No workspace selected, cannot load accounts");
        return;
      }
      const accounts = yield new Promise((resolve, reject) => {
        this.facade.listAccounts(workspaceId).subscribe({
          next: (accounts2) => resolve(accounts2),
          error: (err) => reject(err)
        });
      });
      this.accounts.set(accounts);
    });
  }
  static \u0275fac = function ZifiAccountsTransactionsWidgetComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ZifiAccountsTransactionsWidgetComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _ZifiAccountsTransactionsWidgetComponent, selectors: [["txb-accounts-transactions-widget"]], features: [i0.\u0275\u0275ProvidersFeature([])], decls: 15, vars: 1, consts: [[2, "padding", "20px", "border", "2px solid #6366f1", "border-radius", "12px", "background", "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)", "box-shadow", "0 4px 6px -1px rgba(0, 0, 0, 0.1)"], [2, "display", "flex", "align-items", "center", "margin-bottom", "16px"], [2, "width", "32px", "height", "32px", "background", "#6366f1", "border-radius", "6px", "display", "flex", "align-items", "center", "justify-content", "center", "margin-right", "12px"], [2, "color", "white", "font-weight", "bold", "font-size", "16px"], [2, "font-size", "24px", "font-weight", "700", "color", "#1e293b", "margin", "0"], [2, "background", "white", "border-radius", "8px", "padding", "16px", "box-shadow", "0 1px 3px rgba(0, 0, 0, 0.1)"], [2, "font-size", "18px", "font-weight", "600", "color", "#334155", "margin", "0 0 12px 0"], [2, "list-style", "none", "padding", "0", "margin", "0"], ["style", "display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f1f5f9;", 4, "ngFor", "ngForOf"], [2, "margin-top", "16px", "padding", "12px", "background", "rgba(99, 102, 241, 0.1)", "border-radius", "6px"], [2, "color", "#6366f1", "font-weight", "500"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "padding", "12px 0", "border-bottom", "1px solid #f1f5f9"], [2, "font-weight", "600", "color", "#1e293b", "font-size", "16px"], [2, "font-size", "14px", "color", "#64748b"], [2, "text-align", "right"], [2, "font-weight", "700", "font-size", "18px", "color", "#059669"]], template: function ZifiAccountsTransactionsWidgetComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      i0.\u0275\u0275text(4, "Z");
      i0.\u0275\u0275elementEnd()();
      i0.\u0275\u0275elementStart(5, "h1", 4);
      i0.\u0275\u0275text(6, "Zifi Banking");
      i0.\u0275\u0275elementEnd()();
      i0.\u0275\u0275elementStart(7, "div", 5)(8, "h2", 6);
      i0.\u0275\u0275text(9, "Your Accounts");
      i0.\u0275\u0275elementEnd();
      i0.\u0275\u0275elementStart(10, "ul", 7);
      i0.\u0275\u0275template(11, ZifiAccountsTransactionsWidgetComponent_li_11_Template, 10, 6, "li", 8);
      i0.\u0275\u0275elementEnd()();
      i0.\u0275\u0275elementStart(12, "div", 9)(13, "small", 10);
      i0.\u0275\u0275text(14, " Powered by Zifi UI \u2192 @trexis/business-accounts-transactions-sdk ");
      i0.\u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      i0.\u0275\u0275advance(11);
      i0.\u0275\u0275property("ngForOf", ctx.accounts());
    }
  }, dependencies: [CommonModule, i1.NgForOf, i1.DecimalPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(ZifiAccountsTransactionsWidgetComponent, { className: "ZifiAccountsTransactionsWidgetComponent", filePath: "libs/ui/tenants/zifi/ui-accounts-transactions/src/lib/zifi-accounts-transactions-widget.component.ts", lineNumber: 50 });
})();

// libs/ui/tenants/zifi/ui-accounts-transactions/src/public-api.ts
var UI_BRAND = "ZIFI";
export {
  ZifiAccountsTransactionsWidgetComponent as AccountsTransactionsWidgetComponent,
  UI_BRAND,
  ZifiAccountsTransactionsWidgetComponent
};
//# sourceMappingURL=_trexis_tenants_zifi_accounts_transactions_ui.js.map
