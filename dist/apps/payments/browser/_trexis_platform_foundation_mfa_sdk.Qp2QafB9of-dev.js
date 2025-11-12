import {
  __async
} from "./chunk-IXL2SUOM.js";

// node_modules/@trexis/platform-foundation-mfa-sdk/fesm2022/trexis-platform-foundation-mfa-sdk.mjs
import * as i0 from "@angular/core";
import { InjectionToken, inject, Injectable } from "@angular/core";
import { TransmitAuthService } from "@trexis/platform-identity-shared-sdk";
import { firstValueFrom } from "rxjs";
import { ERROR_MFA_STEPUP_PORT } from "@trexis/platform-foundation-error-sdk";
var TXB_STEP_UP_TRANSPORT = new InjectionToken("TXB_STEP_UP_TRANSPORT");
var TXB_MFA_STEP_UP_DIALOG_COMPONENT = new InjectionToken("TXB_MFA_STEP_UP_DIALOG_COMPONENT");
var TXB_MFA_STEP_UP_DIALOG_OPTIONS = new InjectionToken("TXB_MFA_STEP_UP_DIALOG_OPTIONS");
var TXB_OPEN_DIALOG = new InjectionToken("TXB_OPEN_DIALOG");
var TxbTransmitStepUpTransport = class _TxbTransmitStepUpTransport {
  tx = inject(TransmitAuthService);
  journeyStarted = false;
  currentActionToken = null;
  journeyResponse = null;
  initialize(actionToken, opaqueSid) {
    return __async(this, null, function* () {
      this.currentActionToken = actionToken;
      const sid = opaqueSid || sessionStorage.getItem("opaque_sid") || "";
      if (!window.tsPlatform?.ido) {
        throw new Error("Transmit SDK not initialized");
      }
      const response = yield window.tsPlatform.ido.startJourney("stepup-2.0", {
        additionalParams: {
          opaque_sid: sid,
          action_token: actionToken
        }
      });
      console.log("[MFA Step-Up Payment] Journey started, response:", response);
      this.journeyResponse = response;
      this.journeyStarted = true;
      const appData = response?.data?.app_data || {};
      const availableMethods = {
        phone_number: appData.phone_number || "",
        email: appData.email || ""
      };
      console.log("[MFA Step-Up Payment] Available methods:", availableMethods);
    });
  }
  listMethods() {
    return __async(this, null, function* () {
      if (!this.journeyResponse?.data?.app_data) {
        console.warn("[MFA Step-Up Payment] No journey data available, using defaults");
        return [{
          label: "Text to ***-***-1234",
          value: "sms_otp"
        }, {
          label: "Voice to ***-***-1234",
          value: "voice_otp"
        }];
      }
      const appData = this.journeyResponse.data.app_data;
      const availableMethods = {
        phone_number: appData.phone_number || "",
        email: appData.email || ""
      };
      console.log("[MFA Step-Up Payment] Formatting methods from:", availableMethods);
      const formatted = this.formatContactOptions(availableMethods);
      console.log("[MFA Step-Up Payment] Formatted options:", formatted);
      return formatted.length > 0 ? formatted : [{
        label: "Text to ***-***-1234",
        value: "sms_otp"
      }, {
        label: "Voice to ***-***-1234",
        value: "voice_otp"
      }];
    });
  }
  formatContactOptions(contactInfo) {
    return Object.entries(contactInfo).map(([key, value]) => {
      if (key === "email" || key === "phone_number") {
        const isPhoneNumber = key === "phone_number";
        const label = isPhoneNumber ? `Text to ${value}` : `Email to ${value}`;
        return {
          label,
          value: isPhoneNumber ? "sms_otp" : "email_otp"
        };
      }
      return null;
    }).filter((opt) => opt !== null);
  }
  sendCode(method) {
    return __async(this, null, function* () {
      if (!this.journeyStarted) {
        throw new Error("MFA journey not started. Call initialize() first.");
      }
      const response = yield this.tx.submitClientResponse(method, {});
      if (response.error_data) {
        throw new Error("Failed to send OTP code");
      }
    });
  }
  verifyCode(code) {
    return __async(this, null, function* () {
      const response = yield this.tx.submitClientResponse("client_input", {
        passcode: code
      });
      let currentResponse = response;
      while (currentResponse?.journeyStepId === "action:information") {
        currentResponse = yield this.tx.submitClientResponse("client_input", {});
      }
      console.log("[MFA Step-Up Payment] Verification response:", currentResponse);
      if (currentResponse?.data) {
        try {
          if (currentResponse.data.token) {
            const actionToken = currentResponse.data.token;
            sessionStorage.setItem("mfa_verified_action_token", actionToken);
            console.log("[MFA Step-Up Payment] Action token from MFA response stored:", actionToken.substring(0, 20) + "...");
          }
          if (currentResponse.data.json_data) {
            let tokenData = currentResponse.data.json_data;
            if (typeof tokenData === "string") {
              tokenData = JSON.parse(tokenData);
            }
            if (tokenData?.json_string) {
              const jsonString = typeof tokenData.json_string === "string" ? JSON.parse(tokenData.json_string) : tokenData.json_string;
              console.log("[MFA Step-Up Payment] MFA response tokens:", {
                has_id_token: !!jsonString.id_token,
                has_access_token: !!jsonString.access_token
              });
              if (jsonString.id_token) {
                sessionStorage.setItem("id_token", jsonString.id_token);
                console.log("[MFA Step-Up Payment] Fresh id_token stored");
              }
              if (jsonString.access_token) {
                sessionStorage.setItem("access_token", jsonString.access_token);
              }
              if (jsonString.opaque_sid) {
                sessionStorage.setItem("opaque_sid", jsonString.opaque_sid);
              }
            }
          }
        } catch (e) {
          console.warn("[MFA Step-Up Payment] Failed to parse tokens from MFA response:", e);
        }
      }
      return !currentResponse.error_data && (currentResponse.journeyStepId === "action:success" || currentResponse.journeyStepId === "drs");
    });
  }
  generateActionToken(actionType) {
    return __async(this, null, function* () {
      console.log("[MFA Step-Up Payment] Generating fresh action token for type:", actionType);
      const response = yield this.tx.triggerActionEvent(actionType, null);
      console.log("[MFA Step-Up Payment] Token response:", response);
      if (!response.actionToken) {
        throw new Error("No actionToken returned by Transmit");
      }
      console.log("[MFA Step-Up Payment] Fresh action token generated:", response.actionToken.substring(0, 20) + "...");
      return response.actionToken;
    });
  }
  static \u0275fac = function TxbTransmitStepUpTransport_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbTransmitStepUpTransport)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _TxbTransmitStepUpTransport,
    factory: _TxbTransmitStepUpTransport.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TxbTransmitStepUpTransport, [{
    type: Injectable
  }], null, null);
})();
var TxbMfaStepUpService = class _TxbMfaStepUpService {
  openDialog = inject(TXB_OPEN_DIALOG);
  dialogComponent = inject(TXB_MFA_STEP_UP_DIALOG_COMPONENT, {
    optional: true
  });
  /**
   * Opens the step-up dialog and resolves with a fresh actionToken (or throws if cancelled/failed).
   * @param actionType - The type of action requiring MFA (e.g., 'transaction')
   * @param existingActionToken - Optional existing action token to use for journey initialization
   */
  require(actionType, existingActionToken) {
    return __async(this, null, function* () {
      let actionToken = existingActionToken;
      if (!actionToken) {
        actionToken = "";
      }
      const isDesktop = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(min-width: 1024px)").matches;
      const width = isDesktop ? "640px" : "100vw";
      const height = isDesktop ? "auto" : "100dvh";
      const panelClass = [isDesktop ? "w-[640px]" : "w-screen", isDesktop ? "h-auto" : "h-[100dvh]", "max-w-screen", "max-h-[100dvh]", "m-0", "rounded-none", "border-none", "shadow-none", "bg-transparent", "flex", "flex-col"];
      if (!this.dialogComponent) {
        throw new Error("MFA Step-Up dialog component is not provided. Supply TXB_MFA_STEP_UP_DIALOG_COMPONENT from a UI feature library.");
      }
      const ref = this.openDialog(this.dialogComponent, {
        data: {
          actionType,
          actionToken
        },
        width,
        height,
        ariaLabel: "MFA verification",
        panelClass,
        backdropClass: ["cdk-overlay-dark-backdrop", "bg-black/50"],
        closeOnBackdrop: false
      });
      const res = yield firstValueFrom(ref.closed);
      if (!res || !res.success || !res.actionToken) {
        throw new Error("MFA failed or cancelled");
      }
      const token = res.actionToken;
      return token;
    });
  }
  static \u0275fac = function TxbMfaStepUpService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbMfaStepUpService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
    token: _TxbMfaStepUpService,
    factory: _TxbMfaStepUpService.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(TxbMfaStepUpService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function provideTxbMfaStepUp() {
  return [
    TransmitAuthService,
    {
      provide: TXB_STEP_UP_TRANSPORT,
      useClass: TxbTransmitStepUpTransport
    },
    // Provide to the error SDK as well
    {
      provide: ERROR_MFA_STEPUP_PORT,
      useExisting: TxbMfaStepUpService
    }
  ];
}
export {
  TXB_MFA_STEP_UP_DIALOG_COMPONENT,
  TXB_MFA_STEP_UP_DIALOG_OPTIONS,
  TXB_OPEN_DIALOG,
  TXB_STEP_UP_TRANSPORT,
  TxbMfaStepUpService,
  TxbTransmitStepUpTransport,
  provideTxbMfaStepUp
};
//# sourceMappingURL=_trexis_platform_foundation_mfa_sdk.Qp2QafB9of-dev.js.map
