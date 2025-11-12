import {
  __async
} from "./chunk-Y5RQAIA6.js";

// libs/ui/features/login-security-ui/src/lib/pages/login/login.page.component.ts
import { Component, ViewEncapsulation, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TxbLoginFormComponent, TxbLoginSecurityShellComponent } from "@trexis/ui-sdk";
import { IdentityFacade } from "@trexis/platform-identity-shared-sdk";
import { Router } from "@angular/router";
import * as i0 from "@angular/core";
var _c0 = ["class", "page"];
var LoginPageComponent = class _LoginPageComponent {
  identity = inject(IdentityFacade);
  router = inject(Router);
  isSubmitting = false;
  onLogin(payload) {
    return __async(this, null, function* () {
      this.isSubmitting = true;
      try {
        yield this.identity.login({
          redirectPath: "/",
          username: payload.username,
          password: payload.password
        });
      } catch (error) {
        if (typeof error?.message === "string" && error.message.includes("MFA_REQUIRED")) {
          yield this.handleMfaRequired(error);
        } else {
          console.error("Login failed:", error?.message || error);
        }
      } finally {
        this.isSubmitting = false;
      }
    });
  }
  onForgotPassword() {
    this.router.navigateByUrl("auth/forgot-credentials");
  }
  handleMfaRequired(_error) {
    return __async(this, null, function* () {
      yield this.router.navigateByUrl("/select-mfa-method");
    });
  }
  static \u0275fac = function LoginPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginPageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _LoginPageComponent, selectors: [["txb-login", 8, "page"]], attrs: _c0, decls: 2, vars: 3, consts: [[3, "title"], [3, "submitLogin", "forgotClick", "loading", "disabled"]], template: function LoginPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275elementStart(0, "txb-login-security-shell", 0)(1, "txb-login-form", 1);
      i0.\u0275\u0275listener("submitLogin", function LoginPageComponent_Template_txb_login_form_submitLogin_1_listener($event) {
        return ctx.onLogin($event);
      })("forgotClick", function LoginPageComponent_Template_txb_login_form_forgotClick_1_listener() {
        return ctx.onForgotPassword();
      });
      i0.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i0.\u0275\u0275property("title", "Log In");
      i0.\u0275\u0275advance();
      i0.\u0275\u0275property("loading", ctx.isSubmitting)("disabled", ctx.isSubmitting);
    }
  }, dependencies: [CommonModule, FormsModule, RouterModule, TxbLoginFormComponent, TxbLoginSecurityShellComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(LoginPageComponent, { className: "LoginPageComponent", filePath: "libs/ui/features/login-security-ui/src/lib/pages/login/login.page.component.ts", lineNumber: 16 });
})();

// libs/ui/features/login-security-ui/src/lib/pages/select-mfa-method/select-mfa-method.page.component.ts
import { Component as Component2, Input, ViewEncapsulation as ViewEncapsulation2 } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";
import { FormsModule as FormsModule2 } from "@angular/forms";
import { Router as Router2, RouterModule as RouterModule2 } from "@angular/router";
import { TxbSelectMfaMethodFormComponent, TxbLoginSecurityShellComponent as TxbLoginSecurityShellComponent2 } from "@trexis/ui-sdk";
import { IdentityFacade as IdentityFacade2 } from "@trexis/platform-identity-shared-sdk";
import * as i02 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "@trexis/platform-identity-shared-sdk";
var _c02 = ["class", "page"];
var SelectMfaMethodPageComponent = class _SelectMfaMethodPageComponent {
  router;
  identityFacade;
  otpOptions = {};
  isSubmitting = false;
  constructor(router, identityFacade) {
    this.router = router;
    this.identityFacade = identityFacade;
  }
  mfaOptions = [
    { label: "Text to ***-***-1234", value: "text" },
    { label: "Voice to ***-***-1234", value: "voice" }
  ];
  ngOnInit() {
    const mfaDataStr = sessionStorage.getItem("mfa-data");
    if (mfaDataStr) {
      try {
        const mfaData = JSON.parse(mfaDataStr);
        if (mfaData.availableMethods) {
          const data = this.formatContactOptions(mfaData.availableMethods);
          this.mfaOptions = data.map((option) => ({
            label: option.name,
            value: option.type
          }));
        }
        this.otpOptions = mfaData;
      } catch (error) {
        console.error("Error parsing MFA data from sessionStorage:", error);
      }
    } else {
      console.log("No MFA data found in sessionStorage, using mock data");
    }
  }
  onSelectMfaMethod(payload) {
    return __async(this, null, function* () {
      this.isSubmitting = true;
      try {
        console.log("Page Component - Received MFA method selection:", payload.method);
        yield this.identityFacade.completeMfaSelection({
          method: payload.method
        });
        console.log("MFA method selection completed successfully");
      } catch (error) {
        console.error("MFA method selection failed:", error);
      } finally {
        this.isSubmitting = false;
      }
    });
  }
  formatContactOptions = (contactInfo) => Object.entries(contactInfo).map(([key, value], index) => {
    if (key === "email" || key === "phone_number") {
      const isPhoneNumber = key === "phone_number";
      const label = isPhoneNumber ? `Text to ${value}` : `Email to ${value}`;
      return {
        name: label,
        key: (index + 1).toString(),
        type: isPhoneNumber ? "sms_otp" : "email_otp"
      };
    }
    return null;
  }).filter((option) => option !== null);
  static \u0275fac = function SelectMfaMethodPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SelectMfaMethodPageComponent)(i02.\u0275\u0275directiveInject(i1.Router), i02.\u0275\u0275directiveInject(i2.IdentityFacade));
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _SelectMfaMethodPageComponent, selectors: [["txb-select-mfa-method", 8, "page"]], inputs: { otpOptions: "otpOptions" }, attrs: _c02, decls: 2, vars: 5, consts: [[3, "headerTemplate", "showLogo"], [3, "submitMfaMethod", "mfaOptions", "loading", "disabled"]], template: function SelectMfaMethodPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "txb-login-security-shell", 0)(1, "txb-select-mfa-method-form", 1);
      i02.\u0275\u0275listener("submitMfaMethod", function SelectMfaMethodPageComponent_Template_txb_select_mfa_method_form_submitMfaMethod_1_listener($event) {
        return ctx.onSelectMfaMethod($event);
      });
      i02.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i02.\u0275\u0275property("headerTemplate", true)("showLogo", false);
      i02.\u0275\u0275advance();
      i02.\u0275\u0275property("mfaOptions", ctx.mfaOptions)("loading", ctx.isSubmitting)("disabled", ctx.isSubmitting);
    }
  }, dependencies: [CommonModule2, FormsModule2, RouterModule2, TxbSelectMfaMethodFormComponent, TxbLoginSecurityShellComponent2], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(SelectMfaMethodPageComponent, { className: "SelectMfaMethodPageComponent", filePath: "libs/ui/features/login-security-ui/src/lib/pages/select-mfa-method/select-mfa-method.page.component.ts", lineNumber: 15 });
})();

// libs/ui/features/login-security-ui/src/lib/pages/enter-mfa-code/enter-mfa-code.page.component.ts
import { Component as Component3, ViewEncapsulation as ViewEncapsulation3, inject as inject2 } from "@angular/core";
import { CommonModule as CommonModule3 } from "@angular/common";
import { FormsModule as FormsModule3 } from "@angular/forms";
import { RouterModule as RouterModule3 } from "@angular/router";
import { TxbEnterMfaCodeFormComponent, TxbLoginSecurityShellComponent as TxbLoginSecurityShellComponent3 } from "@trexis/ui-sdk";
import { IdentityFacade as IdentityFacade4 } from "@trexis/platform-identity-shared-sdk";
import * as i03 from "@angular/core";
var _c03 = ["class", "page"];
var EnterMfaCodePageComponent = class _EnterMfaCodePageComponent {
  identity = inject2(IdentityFacade4);
  isSubmitting = false;
  onEnterMfaCode(payload) {
    return __async(this, null, function* () {
      this.isSubmitting = true;
      try {
        yield this.identity.completeMfaCodeEntry(payload.code);
      } catch (error) {
        console.error("Error during MFA code submission process:", error);
      } finally {
        this.isSubmitting = false;
      }
    });
  }
  static \u0275fac = function EnterMfaCodePageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EnterMfaCodePageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _EnterMfaCodePageComponent, selectors: [["txb-enter-mfa-code", 8, "page"]], attrs: _c03, decls: 2, vars: 4, consts: [[3, "headerTemplate", "showLogo"], [3, "submitMfaCode", "loading", "disabled"]], template: function EnterMfaCodePageComponent_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275elementStart(0, "txb-login-security-shell", 0)(1, "txb-enter-mfa-code-form", 1);
      i03.\u0275\u0275listener("submitMfaCode", function EnterMfaCodePageComponent_Template_txb_enter_mfa_code_form_submitMfaCode_1_listener($event) {
        return ctx.onEnterMfaCode($event);
      });
      i03.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i03.\u0275\u0275property("headerTemplate", true)("showLogo", false);
      i03.\u0275\u0275advance();
      i03.\u0275\u0275property("loading", ctx.isSubmitting)("disabled", ctx.isSubmitting);
    }
  }, dependencies: [CommonModule3, FormsModule3, RouterModule3, TxbEnterMfaCodeFormComponent, TxbLoginSecurityShellComponent3], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(EnterMfaCodePageComponent, { className: "EnterMfaCodePageComponent", filePath: "libs/ui/features/login-security-ui/src/lib/pages/enter-mfa-code/enter-mfa-code.page.component.ts", lineNumber: 15 });
})();

// libs/ui/features/login-security-ui/src/lib/pages/forgot-credentials/forgot-credentials.page.component.ts
import { Component as Component4, inject as inject3, ViewEncapsulation as ViewEncapsulation4 } from "@angular/core";
import { CommonModule as CommonModule4 } from "@angular/common";
import { FormsModule as FormsModule4 } from "@angular/forms";
import { Router as Router4, RouterModule as RouterModule4 } from "@angular/router";
import { TxbForgotCredentialsFormComponent, TxbLoginSecurityShellComponent as TxbLoginSecurityShellComponent4 } from "@trexis/ui-sdk";
import { IdentityFacade as IdentityFacade5 } from "@trexis/platform-identity-shared-sdk";
import * as i04 from "@angular/core";
import * as i12 from "@angular/router";
var _c04 = ["class", "page"];
var ForgotCredentialsPageComponent = class _ForgotCredentialsPageComponent {
  router;
  constructor(router) {
    this.router = router;
  }
  identity = inject3(IdentityFacade5);
  isSubmitting = false;
  onForgotCredentials(payload) {
    return __async(this, null, function* () {
      this.isSubmitting = true;
      try {
        yield this.identity.handleTransmitJourneyForgotCredentials(payload.option).then((journeyStepId) => {
          if (journeyStepId == "username_and_phone") {
            this.router.navigate(["/auth/forgot-password"]);
          }
          if (journeyStepId == "forgot_username") {
            this.router.navigate(["/auth/retrieve-username"]);
          }
        });
      } catch (error) {
        console.error("Forgot credentials failed:", error?.message || error);
      } finally {
        this.isSubmitting = false;
      }
    });
  }
  static \u0275fac = function ForgotCredentialsPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ForgotCredentialsPageComponent)(i04.\u0275\u0275directiveInject(i12.Router));
  };
  static \u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _ForgotCredentialsPageComponent, selectors: [["txb-forgot-credentials", 8, "page"]], attrs: _c04, decls: 2, vars: 4, consts: [[3, "headerTemplate", "showLogo"], [3, "submitCredentialsOption", "loading", "disabled"]], template: function ForgotCredentialsPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      i04.\u0275\u0275elementStart(0, "txb-login-security-shell", 0)(1, "txb-forgot-credentials-form", 1);
      i04.\u0275\u0275listener("submitCredentialsOption", function ForgotCredentialsPageComponent_Template_txb_forgot_credentials_form_submitCredentialsOption_1_listener($event) {
        return ctx.onForgotCredentials($event);
      });
      i04.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i04.\u0275\u0275property("headerTemplate", true)("showLogo", false);
      i04.\u0275\u0275advance();
      i04.\u0275\u0275property("loading", ctx.isSubmitting)("disabled", ctx.isSubmitting);
    }
  }, dependencies: [CommonModule4, FormsModule4, RouterModule4, TxbForgotCredentialsFormComponent, TxbLoginSecurityShellComponent4], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(ForgotCredentialsPageComponent, { className: "ForgotCredentialsPageComponent", filePath: "libs/ui/features/login-security-ui/src/lib/pages/forgot-credentials/forgot-credentials.page.component.ts", lineNumber: 15 });
})();

// libs/ui/features/login-security-ui/src/lib/pages/retrieve-username/retrieve-username.page.component.ts
import { Component as Component5, inject as inject4, ViewEncapsulation as ViewEncapsulation5 } from "@angular/core";
import { CommonModule as CommonModule5 } from "@angular/common";
import { FormsModule as FormsModule5 } from "@angular/forms";
import { Router as Router6, RouterModule as RouterModule5 } from "@angular/router";
import { TxbRetrieveUsernameFormComponent, TxbLoginSecurityShellComponent as TxbLoginSecurityShellComponent5 } from "@trexis/ui-sdk";
import { IdentityFacade as IdentityFacade6 } from "@trexis/platform-identity-shared-sdk";
import * as i05 from "@angular/core";
import * as i13 from "@angular/router";
var _c05 = ["class", "page"];
var RetrieveUsernamePageComponent = class _RetrieveUsernamePageComponent {
  router;
  constructor(router) {
    this.router = router;
  }
  identity = inject4(IdentityFacade6);
  isSubmitting = false;
  onRetrieveUsername(payload) {
    return __async(this, null, function* () {
      this.isSubmitting = true;
      try {
        yield this.identity.handleTransmitJourneyRetrieveUsername(payload).then((username) => {
          console.log("Retrieved username:", username);
        });
      } catch (error) {
        console.error("Error retrieving username:", error?.message || error);
      } finally {
        this.isSubmitting = false;
      }
    });
  }
  static \u0275fac = function RetrieveUsernamePageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RetrieveUsernamePageComponent)(i05.\u0275\u0275directiveInject(i13.Router));
  };
  static \u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _RetrieveUsernamePageComponent, selectors: [["txb-retrieve-username", 8, "page"]], attrs: _c05, decls: 2, vars: 4, consts: [[3, "headerTemplate", "showLogo"], [3, "submitRetrieveUsername", "loading", "disabled"]], template: function RetrieveUsernamePageComponent_Template(rf, ctx) {
    if (rf & 1) {
      i05.\u0275\u0275elementStart(0, "txb-login-security-shell", 0)(1, "txb-retrieve-username-form", 1);
      i05.\u0275\u0275listener("submitRetrieveUsername", function RetrieveUsernamePageComponent_Template_txb_retrieve_username_form_submitRetrieveUsername_1_listener($event) {
        return ctx.onRetrieveUsername($event);
      });
      i05.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i05.\u0275\u0275property("headerTemplate", true)("showLogo", false);
      i05.\u0275\u0275advance();
      i05.\u0275\u0275property("loading", ctx.isSubmitting)("disabled", ctx.isSubmitting);
    }
  }, dependencies: [CommonModule5, FormsModule5, RouterModule5, TxbRetrieveUsernameFormComponent, TxbLoginSecurityShellComponent5], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(RetrieveUsernamePageComponent, { className: "RetrieveUsernamePageComponent", filePath: "libs/ui/features/login-security-ui/src/lib/pages/retrieve-username/retrieve-username.page.component.ts", lineNumber: 15 });
})();

// libs/ui/features/login-security-ui/src/lib/pages/forgot-password/forgot-password.page.component.ts
import { Component as Component6, inject as inject5, ViewEncapsulation as ViewEncapsulation6 } from "@angular/core";
import { CommonModule as CommonModule6 } from "@angular/common";
import { FormsModule as FormsModule6 } from "@angular/forms";
import { Router as Router8, RouterModule as RouterModule6 } from "@angular/router";
import { TxbForgotPasswordFormComponent, TxbLoginSecurityShellComponent as TxbLoginSecurityShellComponent6 } from "@trexis/ui-sdk";
import { IdentityFacade as IdentityFacade7 } from "@trexis/platform-identity-shared-sdk";
import * as i06 from "@angular/core";
import * as i14 from "@angular/router";
var _c06 = ["class", "page"];
var ForgotPasswordPageComponent = class _ForgotPasswordPageComponent {
  router;
  constructor(router) {
    this.router = router;
  }
  identity = inject5(IdentityFacade7);
  onForgotPassword(payload) {
    return __async(this, null, function* () {
      try {
        yield this.identity.handleTransmitJourneyGenerateResetPasswordLink(payload);
      } catch (error) {
        console.error("Error during forgot password process:", error);
      }
    });
  }
  static \u0275fac = function ForgotPasswordPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ForgotPasswordPageComponent)(i06.\u0275\u0275directiveInject(i14.Router));
  };
  static \u0275cmp = /* @__PURE__ */ i06.\u0275\u0275defineComponent({ type: _ForgotPasswordPageComponent, selectors: [["txb-forgot-password", 8, "page"]], attrs: _c06, decls: 2, vars: 2, consts: [[3, "headerTemplate", "showLogo"], [3, "submitForgotPassword"]], template: function ForgotPasswordPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      i06.\u0275\u0275elementStart(0, "txb-login-security-shell", 0)(1, "txb-forgot-password-form", 1);
      i06.\u0275\u0275listener("submitForgotPassword", function ForgotPasswordPageComponent_Template_txb_forgot_password_form_submitForgotPassword_1_listener($event) {
        return ctx.onForgotPassword($event);
      });
      i06.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i06.\u0275\u0275property("headerTemplate", true)("showLogo", false);
    }
  }, dependencies: [CommonModule6, FormsModule6, RouterModule6, TxbForgotPasswordFormComponent, TxbLoginSecurityShellComponent6], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassDebugInfo(ForgotPasswordPageComponent, { className: "ForgotPasswordPageComponent", filePath: "libs/ui/features/login-security-ui/src/lib/pages/forgot-password/forgot-password.page.component.ts", lineNumber: 15 });
})();

// libs/ui/features/login-security-ui/src/lib/pages/register-user/register-user.page.component.ts
import { Component as Component7, ViewEncapsulation as ViewEncapsulation7 } from "@angular/core";
import { CommonModule as CommonModule7 } from "@angular/common";
import * as i07 from "@angular/core";
var _c07 = ["class", "page"];
var RegisterUserPageComponent = class _RegisterUserPageComponent {
  static \u0275fac = function RegisterUserPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RegisterUserPageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i07.\u0275\u0275defineComponent({ type: _RegisterUserPageComponent, selectors: [["txb-register-user", 8, "page"]], attrs: _c07, decls: 2, vars: 0, template: function RegisterUserPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      i07.\u0275\u0275elementStart(0, "p");
      i07.\u0275\u0275text(1, "register-user.page works!");
      i07.\u0275\u0275elementEnd();
    }
  }, dependencies: [CommonModule7], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassDebugInfo(RegisterUserPageComponent, { className: "RegisterUserPageComponent", filePath: "libs/ui/features/login-security-ui/src/lib/pages/register-user/register-user.page.component.ts", lineNumber: 11 });
})();

// libs/ui/features/login-security-ui/src/lib/routes.ts
var loginSecurityUiRoutes = [
  { path: "", component: LoginPageComponent },
  { path: "login", component: LoginPageComponent },
  { path: "select-mfa-method", component: SelectMfaMethodPageComponent },
  { path: "enter-mfa-code", component: EnterMfaCodePageComponent },
  { path: "forgot-credentials", component: ForgotCredentialsPageComponent },
  { path: "retrieve-username", component: RetrieveUsernamePageComponent },
  { path: "forgot-password", component: ForgotPasswordPageComponent },
  { path: "register-user", component: RegisterUserPageComponent }
];

// libs/ui/features/login-security-ui/src/lib/pages/mfa-step-up-dialog/mfa-step-up-dialog.component.ts
import { CommonModule as CommonModule8 } from "@angular/common";
import { Component as Component8, ChangeDetectionStrategy, Inject, Optional, inject as inject6, signal } from "@angular/core";
import { DIALOG_DATA, DialogRef } from "@angular/cdk/dialog";
import { TxbSelectMfaMethodFormComponent as TxbSelectMfaMethodFormComponent2 } from "@trexis/ui-sdk";
import { TxbEnterMfaCodeFormComponent as TxbEnterMfaCodeFormComponent2 } from "@trexis/ui-sdk";
import { TXB_STEP_UP_TRANSPORT } from "@trexis/platform-foundation-mfa-sdk";
import * as i08 from "@angular/core";
import * as i15 from "@angular/cdk/dialog";
import * as i22 from "@angular/common";
function TxbMfaStepUpDialogComponent_txb_select_mfa_method_form_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i08.\u0275\u0275getCurrentView();
    i08.\u0275\u0275elementStart(0, "txb-select-mfa-method-form", 5);
    i08.\u0275\u0275listener("submitMfaMethod", function TxbMfaStepUpDialogComponent_txb_select_mfa_method_form_3_Template_txb_select_mfa_method_form_submitMfaMethod_0_listener($event) {
      i08.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i08.\u0275\u0275nextContext();
      return i08.\u0275\u0275resetView(ctx_r1.onSelect($event));
    });
    i08.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i08.\u0275\u0275nextContext();
    i08.\u0275\u0275property("disabled", ctx_r1.busy())("loading", ctx_r1.busy())("mfaOptions", ctx_r1.options());
  }
}
function TxbMfaStepUpDialogComponent_txb_enter_mfa_code_form_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i08.\u0275\u0275getCurrentView();
    i08.\u0275\u0275elementStart(0, "txb-enter-mfa-code-form", 6);
    i08.\u0275\u0275listener("submitMfaCode", function TxbMfaStepUpDialogComponent_txb_enter_mfa_code_form_4_Template_txb_enter_mfa_code_form_submitMfaCode_0_listener($event) {
      i08.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i08.\u0275\u0275nextContext();
      return i08.\u0275\u0275resetView(ctx_r1.onCode($event));
    });
    i08.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i08.\u0275\u0275nextContext();
    i08.\u0275\u0275property("disabled", ctx_r1.busy())("loading", ctx_r1.busy())("instructionText", ctx_r1.instr());
  }
}
var TxbMfaStepUpDialogComponent = class _TxbMfaStepUpDialogComponent {
  data;
  ref;
  constructor(data, ref) {
    this.data = data;
    this.ref = ref;
  }
  transport = inject6(TXB_STEP_UP_TRANSPORT);
  // inputs via dialog data
  actionType = "transaction";
  actionToken = "";
  // state
  mode = signal("select");
  busy = signal(false);
  selectedMethod = signal(null);
  options = signal([]);
  instr = signal("Please enter the verification code");
  ngOnInit() {
    return __async(this, null, function* () {
      this.actionType = this.data?.actionType ?? "transaction";
      this.actionToken = this.data?.actionToken ?? "";
      try {
        const opaqueSid = sessionStorage.getItem("opaque_sid") || void 0;
        yield this.transport.initialize(this.actionToken, opaqueSid);
        const methods = (yield this.transport.listMethods?.()) ?? [
          { label: "Text to ***-***-1234", value: "SMS" },
          { label: "Voice to ***-***-1234", value: "VOICE" }
        ];
        this.options.set(methods);
      } catch (e) {
        this.ref?.close({ success: false, reason: "init-failed", error: e });
      }
    });
  }
  onSelect(ev) {
    return __async(this, null, function* () {
      if (!ev?.method)
        return;
      this.busy.set(true);
      try {
        this.selectedMethod.set(ev.method);
        yield this.transport.sendCode(ev.method);
        this.instr.set(ev.method === "SMS" ? "Enter the 6-digit code sent via text" : ev.method === "VOICE" ? "Enter the 6-digit code you received by phone" : "Enter the verification code");
        this.mode.set("code");
      } catch (e) {
        this.ref?.close({ success: false, reason: "send-failed", error: e });
      } finally {
        this.busy.set(false);
      }
    });
  }
  onCode(ev) {
    return __async(this, null, function* () {
      if (!ev?.code)
        return;
      this.busy.set(true);
      try {
        const ok = yield this.transport.verifyCode(ev.code);
        if (!ok) {
          this.busy.set(false);
          return;
        }
        const freshActionToken = sessionStorage.getItem("mfa_verified_action_token");
        if (!freshActionToken) {
          const token = yield this.transport.generateActionToken(this.actionType);
          this.ref?.close({ success: true, actionToken: token });
        } else {
          this.ref?.close({ success: true, actionToken: freshActionToken });
        }
      } catch (e) {
        this.ref?.close({ success: false, reason: "verify-failed", error: e });
      }
    });
  }
  static \u0275fac = function TxbMfaStepUpDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TxbMfaStepUpDialogComponent)(i08.\u0275\u0275directiveInject(DIALOG_DATA, 8), i08.\u0275\u0275directiveInject(i15.DialogRef, 8));
  };
  static \u0275cmp = /* @__PURE__ */ i08.\u0275\u0275defineComponent({ type: _TxbMfaStepUpDialogComponent, selectors: [["txb-mfa-step-up-dialog"]], decls: 5, vars: 3, consts: [[1, "w-full", "h-full", "flex", "flex-col", "bg-brand-600", "text-text-inverse"], [1, "flex-1", "flex", "items-center", "justify-center", "px-4", "py-6"], [3, "ngSwitch"], [3, "disabled", "loading", "mfaOptions", "submitMfaMethod", 4, "ngSwitchCase"], [3, "disabled", "loading", "instructionText", "submitMfaCode", 4, "ngSwitchCase"], [3, "submitMfaMethod", "disabled", "loading", "mfaOptions"], [3, "submitMfaCode", "disabled", "loading", "instructionText"]], template: function TxbMfaStepUpDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      i08.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      i08.\u0275\u0275elementContainerStart(2, 2);
      i08.\u0275\u0275template(3, TxbMfaStepUpDialogComponent_txb_select_mfa_method_form_3_Template, 1, 3, "txb-select-mfa-method-form", 3)(4, TxbMfaStepUpDialogComponent_txb_enter_mfa_code_form_4_Template, 1, 3, "txb-enter-mfa-code-form", 4);
      i08.\u0275\u0275elementContainerEnd();
      i08.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      i08.\u0275\u0275advance(2);
      i08.\u0275\u0275property("ngSwitch", ctx.mode());
      i08.\u0275\u0275advance();
      i08.\u0275\u0275property("ngSwitchCase", "select");
      i08.\u0275\u0275advance();
      i08.\u0275\u0275property("ngSwitchCase", "code");
    }
  }, dependencies: [CommonModule8, i22.NgSwitch, i22.NgSwitchCase, TxbSelectMfaMethodFormComponent2, TxbEnterMfaCodeFormComponent2], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i08.\u0275setClassDebugInfo(TxbMfaStepUpDialogComponent, { className: "TxbMfaStepUpDialogComponent", filePath: "libs/ui/features/login-security-ui/src/lib/pages/mfa-step-up-dialog/mfa-step-up-dialog.component.ts", lineNumber: 44 });
})();

// libs/ui/features/login-security-ui/src/lib/providers/mfa-step-up-dialog.provider.ts
import { inject as inject7 } from "@angular/core";
import { TXB_MFA_STEP_UP_DIALOG_OPTIONS, TXB_MFA_STEP_UP_DIALOG_COMPONENT, TXB_OPEN_DIALOG } from "@trexis/platform-foundation-mfa-sdk";
import { TXB_DIALOG_OPEN, TxbCdkDialogComponent } from "@trexis/ui-sdk";
function provideMfaStepUpDialog() {
  return [
    { provide: TXB_MFA_STEP_UP_DIALOG_COMPONENT, useValue: TxbMfaStepUpDialogComponent },
    {
      provide: TXB_OPEN_DIALOG,
      useFactory: () => {
        const open = inject7(TXB_DIALOG_OPEN);
        return (component, opts) => open(TxbCdkDialogComponent, {
          data: { component, props: opts?.data ?? {} },
          width: opts?.width,
          height: opts?.height,
          ariaLabel: opts?.ariaLabel,
          panelClass: opts?.panelClass,
          backdropClass: opts?.backdropClass,
          closeOnBackdrop: opts?.closeOnBackdrop
        });
      }
    }
  ];
}
function provideMfaStepUpDialogWithOptions(overrides) {
  return [
    ...provideMfaStepUpDialog(),
    { provide: TXB_MFA_STEP_UP_DIALOG_OPTIONS, useValue: overrides }
  ];
}
export {
  EnterMfaCodePageComponent,
  ForgotCredentialsPageComponent,
  ForgotPasswordPageComponent,
  LoginPageComponent,
  RegisterUserPageComponent,
  RetrieveUsernamePageComponent,
  SelectMfaMethodPageComponent,
  TxbMfaStepUpDialogComponent,
  loginSecurityUiRoutes,
  provideMfaStepUpDialog,
  provideMfaStepUpDialogWithOptions
};
//# sourceMappingURL=_trexis_ui_login_security.js.map
