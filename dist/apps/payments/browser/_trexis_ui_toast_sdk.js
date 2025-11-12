import "./chunk-RVA4KI76.js";

// libs/ui/ui-toast-sdk/src/lib/tokens.ts
import { InjectionToken } from "@angular/core";
var UI_TOAST = new InjectionToken("UI_TOAST");

// libs/ui/ui-toast-sdk/src/lib/config.ts
import { InjectionToken as InjectionToken2, makeEnvironmentProviders } from "@angular/core";
var TXB_TOAST_CONFIG = new InjectionToken2("TXB_TOAST_CONFIG");
function provideTxbToast(config) {
  return makeEnvironmentProviders([{ provide: TXB_TOAST_CONFIG, useValue: config ?? {} }]);
}
export {
  TXB_TOAST_CONFIG,
  UI_TOAST,
  provideTxbToast
};
//# sourceMappingURL=_trexis_ui_toast_sdk.js.map
