import "./chunk-RVA4KI76.js";

// apps/workspaces/src/app/pages/workspace-switch.page.ts
import { CommonModule } from "@angular/common";
import { Component, ViewEncapsulation, ChangeDetectionStrategy } from "@angular/core";
import { StylesInjectorComponent } from "@trexis/ui-sdk";
import { TxbWorkspacesUiComponent } from "@trexis/ui-features-workspaces-ui";
import * as i0 from "@angular/core";
var WorkspaceSwitchPageComponent = class _WorkspaceSwitchPageComponent {
  static \u0275fac = function WorkspaceSwitchPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkspaceSwitchPageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _WorkspaceSwitchPageComponent, selectors: [["txb-workspaces-switch-page"]], decls: 3, vars: 0, consts: [[1, "min-h-[calc(100vh-56px)]", "w-full", "flex", "items-start", "sm:items-center", "justify-center", "p-4"]], template: function WorkspaceSwitchPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275element(0, "trexis-ui-sdk-styles");
      i0.\u0275\u0275elementStart(1, "div", 0);
      i0.\u0275\u0275element(2, "txb-workspaces-ui");
      i0.\u0275\u0275elementEnd();
    }
  }, dependencies: [CommonModule, StylesInjectorComponent, TxbWorkspacesUiComponent], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(WorkspaceSwitchPageComponent, { className: "WorkspaceSwitchPageComponent", filePath: "apps/workspaces/src/app/pages/workspace-switch.page.ts", lineNumber: 22 });
})();

// apps/workspaces/src/app/remote-entry.routes.ts
var routes = [
  {
    path: "",
    providers: [],
    children: [
      { path: "", component: WorkspaceSwitchPageComponent }
    ]
  }
];
export {
  routes
};
//# sourceMappingURL=Routes.js.map
