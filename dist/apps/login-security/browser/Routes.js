import "./chunk-Y5RQAIA6.js";

// apps/login-security/src/app/remote-entry/entry.routes.ts
import { LoginPageComponent, SelectMfaMethodPageComponent, EnterMfaCodePageComponent, ForgotCredentialsPageComponent, RetrieveUsernamePageComponent, ForgotPasswordPageComponent, RegisterUserPageComponent } from "@trexis/ui-login-security";

// apps/login-security/src/app/components/auth-wrapper.component.ts
import { Component } from "@angular/core";
import { Router, RouterOutlet } from "@angular/router";
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
var AuthWrapperComponent = class _AuthWrapperComponent {
  router;
  constructor(router) {
    this.router = router;
    console.log("AuthWrapperComponent constructor called");
  }
  ngOnInit() {
    console.log("AuthWrapperComponent ngOnInit - setting up MFA listeners");
    this.setupMfaEventListeners();
  }
  ngOnDestroy() {
    console.log("AuthWrapperComponent ngOnDestroy - cleaning up MFA listeners");
    window.removeEventListener("trexis:mfa-required", this.handleMfaRequired);
    window.removeEventListener("trexis:mfa-enter-code-requested", this.handleMfaEnterCodeRequested);
  }
  handleMfaRequired = (event) => {
    console.log("MFA event received in AuthWrapperComponent:", event);
    const customEvent = event;
    console.log("Event detail:", customEvent.detail);
    const { component, availableMethods, journeyStepId, response } = customEvent.detail;
    if (component === "SelectMfaMethodPageComponent") {
      console.log("Navigating to MFA selection from AuthWrapper...");
      sessionStorage.setItem("mfa-data", JSON.stringify({
        availableMethods,
        journeyStepId,
        response
      }));
      this.router.navigate(["/auth/select-mfa-method"]).then((success) => {
        console.log("AuthWrapper navigation success:", success);
        console.log("New route:", this.router.url);
      }, (error) => {
        console.error("AuthWrapper navigation error:", error);
        this.router.navigate(["select-mfa-method"]).then((success) => console.log("AuthWrapper fallback navigation success:", success), (error2) => console.error("AuthWrapper fallback navigation error:", error2));
      });
    }
  };
  handleMfaEnterCodeRequested = (event) => {
    console.log("MFA enter code requested event received in AuthWrapperComponent:", event);
    const customEvent = event;
    console.log("Event detail:", customEvent.detail);
    this.router.navigate(["/auth/enter-mfa-code"]).then((success) => {
      console.log("AuthWrapper navigation to enter-mfa-code success:", success);
      console.log("New route:", this.router.url);
    }, (error) => {
      console.error("AuthWrapper navigation to enter-mfa-code error:", error);
      this.router.navigate(["enter-mfa-code"]).then((success) => console.log("AuthWrapper enter-mfa-code fallback navigation success:", success), (error2) => console.error("AuthWrapper enter-mfa-code fallback navigation error:", error2));
    });
  };
  setupMfaEventListeners() {
    console.log("Setting up MFA event listeners in AuthWrapper...");
    window.removeEventListener("trexis:mfa-required", this.handleMfaRequired);
    window.removeEventListener("trexis:mfa-enter-code-requested", this.handleMfaEnterCodeRequested);
    window.addEventListener("trexis:mfa-required", this.handleMfaRequired);
    window.addEventListener("trexis:mfa-enter-code-requested", this.handleMfaEnterCodeRequested);
    console.log("MFA event listeners registered in AuthWrapper");
  }
  static \u0275fac = function AuthWrapperComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthWrapperComponent)(i0.\u0275\u0275directiveInject(i1.Router));
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _AuthWrapperComponent, selectors: [["app-auth-wrapper"]], decls: 1, vars: 0, template: function AuthWrapperComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(AuthWrapperComponent, { className: "AuthWrapperComponent", filePath: "apps/login-security/src/app/components/auth-wrapper.component.ts", lineNumber: 10 });
})();

// apps/login-security/src/app/remote-entry/entry.routes.ts
var routes = [
  {
    path: "",
    component: AuthWrapperComponent,
    children: [
      { path: "login", component: LoginPageComponent, data: { title: "Login", description: "User login page." } },
      { path: "select-mfa-method", component: SelectMfaMethodPageComponent, data: { title: "Select MFA Method", description: "Choose multi-factor authentication method." } },
      { path: "enter-mfa-code", component: EnterMfaCodePageComponent, data: { title: "Enter MFA Code", description: "Enter multi-factor authentication code." } },
      { path: "forgot-credentials", component: ForgotCredentialsPageComponent, data: { title: "Forgot Credentials", description: "Forgot username or password." } },
      { path: "retrieve-username", component: RetrieveUsernamePageComponent, data: { title: "Retrieve forgotten username." } },
      { path: "forgot-password", component: ForgotPasswordPageComponent, data: { title: "Reset forgotten password." } },
      { path: "register-user", component: RegisterUserPageComponent, data: { title: "Create new user account." } },
      { path: "**", redirectTo: "login" }
    ]
  }
];
export {
  routes
};
//# sourceMappingURL=Routes.js.map
