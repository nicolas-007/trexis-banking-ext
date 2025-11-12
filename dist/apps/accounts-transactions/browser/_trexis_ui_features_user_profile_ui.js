import {
  Skeleton,
  SkeletonModule
} from "./chunk-VRM2TC26.js";
import "./chunk-MZQYTSRX.js";
import "./chunk-LP6E7XAW.js";
import "./chunk-MGKVIPYK.js";
import {
  __async
} from "./chunk-RVA4KI76.js";

// libs/ui/features/user-profile-ui/src/lib/pages/user-profile-shell/user-profile-shell.page.ts
import { Component, ViewEncapsulation } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterOutlet } from "@angular/router";
import * as i0 from "@angular/core";
var UserProfileShellPage = class _UserProfileShellPage {
  static \u0275fac = function UserProfileShellPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserProfileShellPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _UserProfileShellPage, selectors: [["trexis-user-profile-shell-page"]], decls: 1, vars: 0, template: function UserProfileShellPage_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [CommonModule, RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(UserProfileShellPage, { className: "UserProfileShellPage", filePath: "libs/ui/features/user-profile-ui/src/lib/pages/user-profile-shell/user-profile-shell.page.ts", lineNumber: 12 });
})();

// libs/ui/features/user-profile-ui/src/lib/pages/user-profile-list/user-profile-list.page.ts
import { Component as Component2, ViewEncapsulation as ViewEncapsulation2, signal } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";

// libs/ui/features/user-profile-ui/src/lib/pages/user-profile-list/user-profile-list.mock.ts
var MOCK_SECTION = [
  { id: 1, entityName: "Anthony Stark" },
  { id: 2, entityName: "Stark Industries" }
];

// libs/ui/features/user-profile-ui/src/lib/pages/user-profile-list/user-profile-list.page.ts
import * as i02 from "@angular/core";
var UserProfileListPage = class _UserProfileListPage {
  loading = signal(false);
  userProfile = signal([]);
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.load();
    });
  }
  load() {
    return __async(this, null, function* () {
      this.loading.set(true);
      try {
        this.userProfile.set(MOCK_SECTION);
      } finally {
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function UserProfileListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserProfileListPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _UserProfileListPage, selectors: [["trexis-user-profile-list"]], decls: 12, vars: 2, consts: [[1, "px-3", "sm:px-4", "md:px-6", "lg:px-8", "py-4"], [1, "mb-2", "mt-4", "font-normal", "text-sm"], [1, "block", "bg-surface-0", "border", "border-gray-200", "rounded-lg", "shadow-sm", "text-text-primary"], [1, "flex", "border-b-1", "border-gray-300", "last:border-b-0", "px-5", "border-solid", "py-3", "text-sm"], [1, "ml-auto"]], template: function UserProfileListPage_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "div", 0)(1, "h3", 1);
      i02.\u0275\u0275text(2, "Profile & Contacts");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(3, "div", 2)(4, "div", 3);
      i02.\u0275\u0275text(5);
      i02.\u0275\u0275elementStart(6, "span", 4);
      i02.\u0275\u0275text(7, ">");
      i02.\u0275\u0275elementEnd()();
      i02.\u0275\u0275elementStart(8, "div", 3);
      i02.\u0275\u0275text(9);
      i02.\u0275\u0275elementStart(10, "span", 4);
      i02.\u0275\u0275text(11, ">");
      i02.\u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      i02.\u0275\u0275advance(5);
      i02.\u0275\u0275textInterpolate1("", ctx.userProfile()[0].entityName, " ");
      i02.\u0275\u0275advance(4);
      i02.\u0275\u0275textInterpolate1("", ctx.userProfile()[1].entityName, " ");
    }
  }, dependencies: [
    CommonModule2,
    SkeletonModule
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(UserProfileListPage, { className: "UserProfileListPage", filePath: "libs/ui/features/user-profile-ui/src/lib/pages/user-profile-list/user-profile-list.page.ts", lineNumber: 28 });
})();

// libs/ui/features/user-profile-ui/src/lib/routes.ts
var userProfileUiRoutes = [
  {
    path: "",
    component: UserProfileShellPage,
    children: [
      { path: "/profile-settings", component: UserProfileListPage },
      // default child
      { path: "", redirectTo: "profile-settings", pathMatch: "full" },
      { path: "**", redirectTo: "" }
    ]
  }
];

// libs/ui/features/user-profile-ui/src/lib/pages/user-profile-details/user-profile-details.page.ts
import { Component as Component3, ViewEncapsulation as ViewEncapsulation3, inject as inject2, signal as signal3 } from "@angular/core";
import { CommonModule as CommonModule3, DatePipe, DOCUMENT } from "@angular/common";

// libs/ui/features/user-profile-ui/src/lib/pages/user-profile-details/user-profile-details.mock.ts
var MOCK_SECTIONS = {
  username: "tony.stark",
  firstName: "Anthony",
  lastName: "Stark",
  email: "tony.stark@trexis.net",
  emailVerified: true,
  enabled: true,
  idpStatus: "ACTIVE",
  userType: "ENTITY_ADMIN",
  lastLogin: "2025-10-08T07:16:26.127Z",
  addresses: [
    {
      type: "RESIDENTIAL",
      line1: "10880 Malibu Point #100b",
      city: "Malibu",
      state: "CA",
      postalCode: "90265",
      country: "US",
      primary: true
    }
  ],
  contactPoints: [
    {
      type: "EMAIL",
      name: "Email",
      value: "tony.stark@trexis.net",
      primary: false
    },
    {
      type: "VOICE",
      name: "Home",
      prefix: "1",
      value: "9098832276",
      primary: false
    },
    {
      type: "SMS",
      name: "Mobile",
      prefix: "1",
      value: "9098832276",
      primary: false
    }
  ],
  entities: [
    {
      name: "Stark Industries",
      type: "BUSINESS",
      allowedActions: [],
      primary: false,
      addresses: [
        {
          type: "BUSINESS",
          line1: "151 Anderson Drive Apt. 8A",
          city: "Costa Mesa",
          state: "CA",
          postalCode: "92627",
          country: "US",
          primary: true
        }
      ],
      contactPoints: [
        {
          type: "EMAIL",
          name: "Email",
          value: "stark.industries@trexis.net",
          primary: false
        },
        {
          type: "VOICE",
          name: "Home",
          prefix: "1",
          value: "4445566767",
          primary: false
        },
        {
          type: "SMS",
          name: "Mobile",
          prefix: "1",
          value: "7568787645",
          primary: false
        }
      ]
    },
    {
      name: "Avengers",
      type: "BUSINESS",
      allowedActions: [],
      primary: false,
      addresses: [
        {
          type: "BUSINESS",
          line1: "151 Anderson Drive Apt. 8A",
          city: "Costa Mesa",
          state: "CA",
          postalCode: "92627",
          country: "US",
          primary: true
        }
      ],
      contactPoints: [
        {
          type: "EMAIL",
          name: "Email",
          value: "avengers@trexis.net",
          primary: false
        },
        {
          type: "VOICE",
          name: "Home",
          prefix: "1",
          value: "4445566767",
          primary: false
        },
        {
          type: "SMS",
          name: "Mobile",
          prefix: "1",
          value: "7568787645",
          primary: false
        }
      ]
    }
  ]
};

// node_modules/@trexis/user-profile-sdk/fesm2022/trexis-user-profile-sdk.mjs
import * as i03 from "@angular/core";
import { InjectionToken, inject, signal as signal2, Injectable, Optional } from "@angular/core";
import { tap, of, map, throwError } from "rxjs";
import { Apollo } from "apollo-angular";
import * as i1 from "@angular/common/http";
import { GetUserLastLoginGQL, GetTenantUserProfileGQL, GetUserNameGQL } from "@trexis/platform-api-client-graphql-shared-sdk";
var USER_PROFILE_API = new InjectionToken("USER_PROFILE_API");
var UserProfileFacade = class _UserProfileFacade {
  api = inject(USER_PROFILE_API);
  loading = signal2(false);
  getUserLastLogin() {
    return this.api.getUserLastLogin().pipe(tap(() => this.loading.set(false)));
  }
  getTenantUserProfile(isUnique) {
    return this.api.getTenantUserProfile({
      isUnique: isUnique ?? false
    }).pipe(tap(() => this.loading.set(false)));
  }
  getUserNameInfo() {
    return this.api.getUserNameInfo().pipe(tap(() => this.loading.set(false)));
  }
  static \u0275fac = function UserProfileFacade_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserProfileFacade)();
  };
  static \u0275prov = /* @__PURE__ */ i03.\u0275\u0275defineInjectable({
    token: _UserProfileFacade,
    factory: _UserProfileFacade.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(UserProfileFacade, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function formatAddressLabel(label, type) {
  const typeLabel = type ? "(Primary)" : "";
  return `${toSentenceCase(label)} ${typeLabel}`;
}
function toSentenceCase(str = "") {
  const trimmed = str.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase() : "";
}
function formatAddress(address) {
  return `${address.line1} ${address.city}, ${address.state} ${address.postalCode} ${address.country}`;
}
function formatPhoneNumber(phoneNumber, omitCountryCode = true, countryCodeToOmit = "+1") {
  let phone = String(phoneNumber).trim();
  if (omitCountryCode && phone.startsWith(countryCodeToOmit)) {
    phone = phone.slice(2).trim();
  }
  if (!/^\d{10}$/.test(phone)) {
    return phone;
  }
  return `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`;
}
var GraphqlUserProfileApi = class _GraphqlUserProfileApi {
  http;
  apollo = inject(Apollo);
  getUserLastLoginGQL = inject(GetUserLastLoginGQL);
  getTenantUserProfileGQL = inject(GetTenantUserProfileGQL);
  getUserNameGQL = inject(GetUserNameGQL);
  constructor(http) {
    this.http = http;
  }
  getUserLastLogin() {
    return this.getUserLastLoginGQL.fetch({}, {
      fetchPolicy: "network-only"
    }).pipe(
      //map
      map((res) => {
        const data = res?.data?.getTenantUserProfile ?? {};
        return {
          firstName: data?.firstName,
          lastLogin: data?.lastLogin
        };
      })
    ) ?? of([]);
  }
  getTenantUserProfile(params) {
    return this.getTenantUserProfileGQL.fetch({
      isUnique: params.isUnique ?? false
    }, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => this.mapProfile(res?.data?.getTenantUserProfile))) ?? throwError(() => new Error("User Profile service not available"));
  }
  getUserNameInfo() {
    return this.getUserNameGQL.fetch({}, {
      fetchPolicy: "network-only"
    }).pipe(map((res) => {
      const data = res?.data?.getTenantUserProfile ?? {};
      return {
        externalId: data?.externalId,
        firstName: data?.firstName,
        lastName: data?.lastName
      };
    }));
  }
  // --------- mappers (local to adapter; keep models transport-agnostic) ----------
  mapProfile(data) {
    if (!data) return {};
    return {
      username: data.username ?? void 0,
      externalId: data.externalId ?? void 0,
      externalTenantId: data.externalTenantId ?? void 0,
      firstName: data.firstName ?? void 0,
      lastName: data.lastName ?? void 0,
      lastLogin: data.lastLogin ?? void 0,
      email: data.email ?? void 0,
      emailVerified: data.emailVerified ?? void 0,
      enabled: data.enabled ?? void 0,
      userType: data.userType ?? void 0,
      allowedActions: data.allowedActions ?? void 0,
      addresses: data.addresses ?? void 0,
      entities: data.entities ?? void 0,
      contactPoints: data.contactPoints ?? void 0
    };
  }
  mapEntities(data) {
    if (!data) return {
      externalId: void 0,
      allowedActions: void 0,
      primary: void 0,
      addresses: void 0,
      contactPoints: void 0,
      type: void 0,
      name: void 0
    };
    return {
      externalId: data.externalId ?? void 0,
      allowedActions: data.allowedActions ?? void 0,
      primary: data.primary ?? void 0,
      addresses: data.addresses ?? void 0,
      contactPoints: data.contactPoints ?? void 0,
      type: data.type ?? void 0,
      name: data.name ?? void 0
    };
  }
  mapContactPoints(data) {
    if (!data) return {
      id: void 0,
      type: void 0,
      name: void 0,
      prefix: void 0,
      value: void 0,
      suffix: void 0,
      primary: void 0,
      mfaEnabled: void 0
    };
    return {
      id: data.id ?? void 0,
      type: data.type ?? void 0,
      name: data.name ?? void 0,
      prefix: data.prefix ?? void 0,
      value: data.value ?? void 0,
      suffix: data.suffix ?? void 0,
      primary: data.primary ?? void 0,
      mfaEnabled: data.mfaEnabled ?? void 0
    };
  }
  mapAddresses(data) {
    if (!data) return {
      id: void 0,
      type: void 0,
      name: void 0,
      line1: void 0,
      line2: void 0,
      line3: void 0,
      city: void 0,
      state: void 0,
      postalCode: void 0,
      country: void 0,
      primary: void 0
    };
    return {
      id: data.id ?? void 0,
      type: data.type ?? void 0,
      name: data.name ?? void 0,
      line1: data.line1 ?? void 0,
      line2: data.line2 ?? void 0,
      line3: data.line3 ?? void 0,
      city: data.city ?? void 0,
      state: data.state ?? void 0,
      postalCode: data.postalCode ?? void 0,
      country: data.country ?? void 0,
      primary: data.primary ?? void 0
    };
  }
  static \u0275fac = function GraphqlUserProfileApi_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GraphqlUserProfileApi)(i03.\u0275\u0275inject(i1.HttpClient, 8));
  };
  static \u0275prov = /* @__PURE__ */ i03.\u0275\u0275defineInjectable({
    token: _GraphqlUserProfileApi,
    factory: _GraphqlUserProfileApi.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(GraphqlUserProfileApi, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{
    type: i1.HttpClient,
    decorators: [{
      type: Optional
    }]
  }], null);
})();

// libs/ui/features/user-profile-ui/src/lib/pages/user-profile-details/user-profile-details.page.ts
import { WorkspaceFacade } from "@trexis/business-workspace-sdk";
import { TxbKeyValueListComponent, TxbButtonComponent, TxbHeaderProfileComponent } from "@trexis/ui-sdk";
import * as i04 from "@angular/core";
import * as i12 from "@angular/common";
function UserProfileDetailsPage_div_1_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementStart(0, "div", 3)(1, "section", 4)(2, "div", 5)(3, "div", 6)(4, "div", 7);
    i04.\u0275\u0275element(5, "p-skeleton", 8)(6, "p-skeleton", 8);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(7, "div", 9);
    i04.\u0275\u0275element(8, "p-skeleton", 10);
    i04.\u0275\u0275elementStart(9, "div", 11);
    i04.\u0275\u0275element(10, "p-skeleton", 12)(11, "p-skeleton", 13)(12, "p-skeleton", 14);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(13, "div", 15);
    i04.\u0275\u0275element(14, "p-skeleton", 16);
    i04.\u0275\u0275elementEnd()()();
    i04.\u0275\u0275elementStart(15, "div", 17);
    i04.\u0275\u0275element(16, "p-skeleton", 18);
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(17, "div", 5)(18, "div", 19)(19, "div", 7);
    i04.\u0275\u0275element(20, "p-skeleton", 8)(21, "p-skeleton", 8);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(22, "div", 9);
    i04.\u0275\u0275element(23, "p-skeleton", 10);
    i04.\u0275\u0275elementStart(24, "div", 11);
    i04.\u0275\u0275element(25, "p-skeleton", 12);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(26, "div", 15);
    i04.\u0275\u0275element(27, "p-skeleton", 16);
    i04.\u0275\u0275elementEnd()()();
    i04.\u0275\u0275elementStart(28, "div", 17);
    i04.\u0275\u0275element(29, "p-skeleton", 18);
    i04.\u0275\u0275elementEnd()()()();
  }
}
function UserProfileDetailsPage_div_2_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275elementStart(1, "div", 27);
    i04.\u0275\u0275element(2, "txb-keyvalue-list", 28)(3, "txb-keyvalue-list", 28)(4, "txb-keyvalue-list", 28)(5, "txb-keyvalue-list", 28);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext(2);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275property("header", ctx_r1.emailHeader)("rows", ctx_r1.emailRows);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("header", ctx_r1.phoneHeader)("rows", ctx_r1.createPhoneRows(ctx_r1.userProfile().contactPoints, 0));
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("header", ctx_r1.securityHeader)("rows", ctx_r1.securityRows);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("header", ctx_r1.addressHeader)("rows", ctx_r1.createAddressRows(ctx_r1.userProfile().addresses, 0));
  }
}
function UserProfileDetailsPage_div_2_ng_container_9_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275elementStart(1, "div", 27);
    i04.\u0275\u0275element(2, "txb-keyvalue-list", 28)(3, "txb-keyvalue-list", 28);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r4 = i04.\u0275\u0275nextContext();
    const entity_r6 = ctx_r4.$implicit;
    const i_r4 = ctx_r4.index;
    const ctx_r1 = i04.\u0275\u0275nextContext(2);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275property("header", ctx_r1.phoneHeader)("rows", ctx_r1.createPhoneRows(entity_r6.contactPoints, i_r4 + 1));
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("header", ctx_r1.addressHeader)("rows", ctx_r1.createAddressRows(entity_r6.addresses, i_r4 + 1));
  }
}
function UserProfileDetailsPage_div_2_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementContainerStart(0);
    i04.\u0275\u0275elementStart(1, "txb-header-profile", 22)(2, "button", 29);
    i04.\u0275\u0275listener("click", function UserProfileDetailsPage_div_2_ng_container_9_Template_button_click_2_listener() {
      const i_r4 = i04.\u0275\u0275restoreView(_r3).index;
      const ctx_r1 = i04.\u0275\u0275nextContext(2);
      return i04.\u0275\u0275resetView(ctx_r1.onEdit(i_r4 + 1));
    });
    i04.\u0275\u0275text(3, " Edit ");
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(4, "txb-button", 24);
    i04.\u0275\u0275listener("clicked", function UserProfileDetailsPage_div_2_ng_container_9_Template_txb_button_clicked_4_listener() {
      const i_r4 = i04.\u0275\u0275restoreView(_r3).index;
      const ctx_r1 = i04.\u0275\u0275nextContext(2);
      return i04.\u0275\u0275resetView(ctx_r1.onToggleProfileDetails(i_r4 + 1));
    });
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275template(5, UserProfileDetailsPage_div_2_ng_container_9_ng_container_5_Template, 4, 4, "ng-container", 25);
    i04.\u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const entity_r6 = ctx.$implicit;
    const i_r4 = ctx.index;
    const ctx_r1 = i04.\u0275\u0275nextContext(2);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("title", "MY COMPANY")("profileIndex", i_r4 + 2)("profileTotal", ctx_r1.totalProfiles)("name", entity_r6.name || "")("username", "")("lastLogin", "")("avatarUrl", "/assets/trexis/icons/business-profile-avatar.svg");
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275property("label", ctx_r1.showButtonContent[i_r4 + 1].text)("text", true)("icon", ctx_r1.showButtonContent[i_r4 + 1].icon)("iconPos", "left")("useTailwindSkin", true);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("ngIf", ctx_r1.showButtonContent[i_r4 + 1].showContent);
  }
}
function UserProfileDetailsPage_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "div", 20)(1, "section", 4)(2, "div", 21)(3, "txb-header-profile", 22)(4, "button", 23);
    i04.\u0275\u0275listener("click", function UserProfileDetailsPage_div_2_Template_button_click_4_listener() {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.onEdit(0));
    });
    i04.\u0275\u0275text(5, " Edit ");
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(6, "txb-button", 24);
    i04.\u0275\u0275listener("clicked", function UserProfileDetailsPage_div_2_Template_txb_button_clicked_6_listener() {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.onToggleProfileDetails(0));
    });
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275template(7, UserProfileDetailsPage_div_2_ng_container_7_Template, 6, 8, "ng-container", 25);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(8, "div", 21);
    i04.\u0275\u0275template(9, UserProfileDetailsPage_div_2_ng_container_9_Template, 6, 13, "ng-container", 26);
    i04.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275property("title", "MY PROFILE")("profileIndex", 1)("profileTotal", ctx_r1.totalProfiles)("name", ctx_r1.primaryProfile.fullName)("username", ctx_r1.primaryProfile.username)("lastLogin", ctx_r1.primaryProfile.lastLogin)("avatarUrl", ctx_r1.themeUserAvatarIconUrl);
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275property("label", ctx_r1.showButtonContent[0].text)("text", true)("icon", ctx_r1.showButtonContent[0].icon)("iconPos", "left")("useTailwindSkin", true);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275property("ngIf", ctx_r1.showButtonContent[0].showContent);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275property("ngForOf", ctx_r1.userProfile().entities);
  }
}
var UserProfileDetailsPage = class _UserProfileDetailsPage {
  facade = inject2(UserProfileFacade);
  workspace = inject2(WorkspaceFacade);
  document = inject2(DOCUMENT);
  _datePipe = inject2(DatePipe);
  loading = signal3(false);
  userProfile = signal3({});
  get themeUserAvatarIconUrl() {
    return this.getThemeAsset("--ds-profile-avatar-url") || "/assets/trexis/icons/profile-avatar.svg";
  }
  get themeBusinessAvatarIconUrl() {
    return this.getThemeAsset("--ds-business-profile-avatar-url") || "/assets/trexis/icons/business-profile-avatar.svg";
  }
  get themeShieldIconUrl() {
    return this.getThemeAsset("--ds-ui-shield-icon-url") || "/assets/trexis/icons/ui-shield.svg";
  }
  get themeChevronRightIconUrl() {
    return this.getThemeAsset("--ds-ui-chevron-right-url") || "/assets/trexis/icons/ui-chevron-right.svg";
  }
  get themeSecurityVerifiedIconUrl() {
    return this.getThemeAsset("--ds-ui-verified-icon-url") || "/assets/trexis/icons/ui-security-verified-1.svg";
  }
  get themeEditPencilIconUrl() {
    return this.getThemeAsset("--ds-ui-edit-pencil-url") || "/assets/trexis/icons/ui-edit-pencil.svg";
  }
  primaryProfile = {
    fullName: "",
    username: "",
    lastLogin: ""
  };
  emailHeader = { title: "Email Addresses" };
  addressHeader = { title: "Addresses" };
  phoneHeader = { title: "Phone Numbers" };
  emailRows = [];
  securityHeader = { title: "Security Verification Contacts", leadingIconUrl: this.themeShieldIconUrl };
  securityRows = [
    { label: "Mobile Phone", value: "(555) 654-3210" },
    { label: "Work Email", value: "tony.stark@starkindustries.com" },
    { label: "Security", isLinkRow: true, linkLabel: "To edit, go to Security Center", routerLink: ["/security"], linkIconUrl: this.themeChevronRightIconUrl }
  ];
  showButtonContent = [];
  totalProfiles = 1;
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.load();
      this.buildPrimaryProfile();
      this.buildShowButtonContent();
      this.calTotalProfiles();
    });
  }
  load() {
    return __async(this, null, function* () {
      this.loading.set(true);
      try {
        const workspaceId = yield new Promise((resolve) => {
          let sub;
          sub = this.workspace.selectedId().subscribe((id) => {
            resolve(id);
            sub?.unsubscribe();
          });
        });
        if (!workspaceId) {
          console.warn("[UserProfileListPage] No workspace selected; using mock.");
          this.userProfile.set(MOCK_SECTIONS);
          return;
        }
        let userProfile = {};
        try {
          userProfile = yield new Promise((resolve, reject) => {
            let sub;
            sub = this.facade.getTenantUserProfile(true).subscribe({
              next: (a) => {
                resolve(a);
                sub?.unsubscribe();
              },
              error: (err) => {
                reject(err);
                sub?.unsubscribe();
              }
            });
          });
        } catch (err) {
          console.error("[UserProfileListPage] Failed to load accounts", err);
          userProfile = {};
        }
        this.userProfile.set(userProfile);
      } finally {
        this.loading.set(false);
      }
    });
  }
  getThemeAsset(varName) {
    return getComputedStyle(this.document.documentElement).getPropertyValue(varName).trim();
  }
  buildPrimaryProfile() {
    this.primaryProfile = {
      fullName: `${this.userProfile().firstName} ${this.userProfile().lastName}`,
      username: this.userProfile().username ?? "",
      lastLogin: this.formateLastLoginDate(this.userProfile().lastLogin ?? "")
    };
    this.setUserEmail();
  }
  setUserEmail() {
    this.emailRows.push({
      label: "Work",
      value: this.userProfile().email ?? "",
      trailingIconUrl: this.userProfile().emailVerified ? this.themeSecurityVerifiedIconUrl : "",
      editable: this.userProfile().emailVerified ? false : this.showButtonContent[0].editContent,
      editIconUrl: this.themeEditPencilIconUrl
    });
  }
  formateLastLoginDate(lastLogin) {
    return this._datePipe.transform(lastLogin, "MMM dd, y 'at' h:mma")?.replace("AM", "am").replace("PM", "pm") ?? "";
  }
  buildShowButtonContent() {
    this.showButtonContent = [{ showContent: false, text: "Show Details", icon: "pi pi-plus", editContent: false }];
    this.userProfile().entities?.forEach(() => {
      this.showButtonContent.push({
        showContent: false,
        text: "Show Details",
        icon: "pi pi-plus",
        editContent: false
      });
    });
  }
  calTotalProfiles() {
    this.totalProfiles = (this.userProfile().entities?.length ?? 0) + 1;
  }
  createPhoneRows(data, index) {
    const phoneRows = [];
    data?.forEach((v) => {
      phoneRows.push({
        label: v.name ?? "",
        value: formatPhoneNumber(v.value ?? ""),
        trailingIconUrl: v.primary ? this.themeSecurityVerifiedIconUrl : "",
        editable: this.showButtonContent[index].editContent,
        editIconUrl: this.themeEditPencilIconUrl
      });
    });
    return phoneRows;
  }
  createAddressRows(data, index) {
    const addressRows = [];
    data?.forEach((v, i) => {
      addressRows.push({
        label: formatAddressLabel(v.type ?? "", v.primary),
        value: formatAddress(v ?? ""),
        trailingIconUrl: "",
        editable: this.showButtonContent[index].editContent,
        editIconUrl: this.themeEditPencilIconUrl
      });
    });
    return addressRows;
  }
  onToggleProfileDetails(i = 0) {
    const check = this.showButtonContent[i].showContent;
    this.showButtonContent[i].showContent = !check;
    this.showButtonContent[i].text = check ? "Show Details" : "Hide Details";
    this.showButtonContent[i].icon = check ? "pi pi-plus" : "pi pi-minus";
  }
  onEdit(i) {
    const check = this.showButtonContent[i].editContent;
    this.showButtonContent[i].editContent = !check;
  }
  static \u0275fac = function UserProfileDetailsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserProfileDetailsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _UserProfileDetailsPage, selectors: [["trexis-user-profile-details"]], features: [i04.\u0275\u0275ProvidersFeature([DatePipe])], decls: 3, vars: 2, consts: [[1, "px-3", "sm:px-4", "md:px-6", "lg:px-8", "py-4"], ["class", "relative space-y-4", "aria-busy", "true", 4, "ngIf"], ["class", "space-y-4", 4, "ngIf"], ["aria-busy", "true", 1, "relative", "space-y-4"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4"], [1, "flex", "flex-col"], [1, "flex", "flex-col", "bg-gray-50", "p-3"], [1, "flex", "justify-between", "pb-4", "mb-4"], ["width", "5rem", "height", "1.25rem"], [1, "flex", "flex-row", "gap-3", "relative", "items-center"], ["width", "3rem", "height", "3rem"], [1, "flex", "flex-col", "w-full"], ["width", "12rem", "height", "3rem"], ["width", "5rem", "height", "1.25rem", "styleClass", "my-2"], ["width", "10rem", "height", "1.25rem"], [1, "absolute", "bottom-0", "right-0", "mt-auto"], ["width", "2rem", "height", "1.25rem"], [1, "w-full", "py-4"], ["width", "10rem", "height", "2rem"], [1, "flex", "flex-col", "bg-gray-50", "p-3", "min-h-[160px]"], [1, "space-y-4"], [1, ""], [3, "title", "profileIndex", "profileTotal", "name", "username", "lastLogin", "avatarUrl"], ["txb-profile-action", "", 1, "text-xs", "font-medium", "text-brand-600", "hover:underline", 3, "click"], [3, "clicked", "label", "text", "icon", "iconPos", "useTailwindSkin"], [4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "px-3"], [3, "header", "rows"], ["txb-profile-action", "", 1, "text-xs", "font-medium", "text-brand-600", "hover:underline", "ml-auto", 3, "click"]], template: function UserProfileDetailsPage_Template(rf, ctx) {
    if (rf & 1) {
      i04.\u0275\u0275elementStart(0, "div", 0);
      i04.\u0275\u0275template(1, UserProfileDetailsPage_div_1_Template, 30, 0, "div", 1)(2, UserProfileDetailsPage_div_2_Template, 10, 14, "div", 2);
      i04.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i04.\u0275\u0275advance();
      i04.\u0275\u0275property("ngIf", ctx.loading());
      i04.\u0275\u0275advance();
      i04.\u0275\u0275property("ngIf", !ctx.loading());
    }
  }, dependencies: [
    CommonModule3,
    i12.NgForOf,
    i12.NgIf,
    SkeletonModule,
    Skeleton,
    TxbKeyValueListComponent,
    TxbButtonComponent,
    TxbHeaderProfileComponent
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(UserProfileDetailsPage, { className: "UserProfileDetailsPage", filePath: "libs/ui/features/user-profile-ui/src/lib/pages/user-profile-details/user-profile-details.page.ts", lineNumber: 25 });
})();
export {
  UserProfileDetailsPage,
  UserProfileListPage,
  UserProfileShellPage,
  userProfileUiRoutes
};
//# sourceMappingURL=_trexis_ui_features_user_profile_ui.js.map
