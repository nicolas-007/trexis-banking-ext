import {
  providePrimeNG
} from "./chunk-LP6E7XAW.js";
import "./chunk-MGKVIPYK.js";
import {
  __async
} from "./chunk-RVA4KI76.js";

// libs/ui/theme-system-config/src/lib/theme.service.ts
import { Injectable, inject } from "@angular/core";
import { DOCUMENT } from "@angular/common";
import * as i0 from "@angular/core";
var ThemeService = class _ThemeService {
  doc = inject(DOCUMENT);
  utilitiesEl;
  fontEl;
  apply(config) {
    const root = this.doc.documentElement;
    Object.entries(config.cssVars).forEach(([k, v]) => root.style.setProperty(k, v));
    this.utilitiesEl?.remove();
    if (config.utilitiesCss) {
      this.utilitiesEl = this.doc.createElement("style");
      this.utilitiesEl.setAttribute("data-brand-utilities", "trexis");
      this.utilitiesEl.textContent = config.utilitiesCss;
      this.doc.head.appendChild(this.utilitiesEl);
    }
    this.injectFontFaces(config.fontFaces ?? []);
  }
  applyCssVars(vars) {
    const root = this.doc.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  }
  setPrimePreset(preset) {
    console.log("Theme preset applied:", preset);
  }
  injectFontFaces(faces) {
    this.fontEl?.remove();
    this.doc.querySelectorAll("link[data-ds-font-preload]").forEach((e) => e.remove());
    if (!faces.length)
      return;
    faces.forEach((face) => {
      if (!face.preload)
        return;
      const firstSrc = face.src[0];
      if (!firstSrc)
        return;
      const link = this.doc.createElement("link");
      link.rel = "preload";
      link.as = "font";
      link.href = firstSrc.url;
      link.type = "font/woff2";
      if (face.crossOrigin !== void 0)
        link.crossOrigin = face.crossOrigin;
      link.setAttribute("data-ds-font-preload", "1");
      this.doc.head.appendChild(link);
    });
    const rules = [];
    for (const face of faces) {
      const src = face.src.map((s) => `url("${s.url}")${s.format ? ` format("${s.format}")` : ""}`).join(", ");
      rules.push(`
@font-face {
  font-family: "${face.family}";
  font-style: ${face.style || "normal"};
  font-weight: ${face.weight || "400"};
  font-display: ${face.display ?? "swap"};
  src: ${src};
}`);
    }
    this.fontEl = this.doc.createElement("style");
    this.fontEl.setAttribute("data-ds-font", "1");
    this.fontEl.textContent = rules.join("\n");
    this.doc.head.appendChild(this.fontEl);
  }
  static \u0275fac = function ThemeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThemeService)();
  };
  static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({ token: _ThemeService, factory: _ThemeService.\u0275fac, providedIn: "root" });
};

// libs/ui/theme-system-config/src/lib/theme-switcher.service.ts
import { Injectable as Injectable2, signal } from "@angular/core";
import * as i02 from "@angular/core";
function injectFontFaces(fonts, styleId = "txb-fontfaces") {
  if (!fonts?.length)
    return;
  let tag = document.getElementById(styleId);
  if (!tag) {
    tag = document.createElement("style");
    tag.id = styleId;
    document.head.appendChild(tag);
  }
  tag.textContent = fonts.map((f) => {
    const src = (f.src || []).map((s) => `url('${s.url}') format('${s.format}')`).join(", ");
    return `@font-face{
        font-family:'${f.family}';
        font-style:${f.style || "normal"};
        font-weight:${f.weight || "400"};
        font-display:${f.display || "swap"};
        src:${src};
      }`;
  }).join("\n");
}
function loadBrandConfig(key) {
  return __async(this, null, function* () {
    if (key === "zifi") {
      return {
        preset: {},
        // Would be zifiPreset
        cssVars: {
          "--ds-brand-500": "#6366F1",
          // Indigo for Zifi
          "--ds-brand-600": "#4F46E5",
          "--ds-text-inverse": "#FFFFFF",
          "--ds-text-primary": "#111827",
          "--ds-logo-header": `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='28' viewBox='0 0 120 28'><text x='10' y='20' fill='white' font-family='sans-serif' font-size='16' font-weight='bold'>ZIFI</text></svg>")`,
          "--ds-logo-header-w": "120px",
          "--ds-logo-header-h": "28px"
        },
        options: {
          darkModeSelector: ".app-dark",
          cssLayer: { name: "primeng", order: "tailwind-base, primeng, tailwind-utilities" }
        }
      };
    }
    return {
      preset: {},
      // Would be trexisPreset
      cssVars: {
        "--ds-brand-500": "#0A2E3C",
        // Trexis brand
        "--ds-brand-600": "#082733",
        "--ds-text-inverse": "#FFFFFF",
        "--ds-text-primary": "#111827",
        "--ds-logo-header": `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='28' viewBox='0 0 120 28'><text x='10' y='20' fill='white' font-family='sans-serif' font-size='16' font-weight='bold'>TREXIS</text></svg>")`,
        "--ds-logo-header-w": "120px",
        "--ds-logo-header-h": "28px"
      },
      options: {
        darkModeSelector: ".app-dark",
        cssLayer: { name: "primeng", order: "tailwind-base, primeng, tailwind-utilities" }
      }
    };
  });
}
var ThemeSwitcherService = class _ThemeSwitcherService {
  active = signal("trexis");
  /** Apply the theme bundle: CSS vars, font-faces, and a data-theme marker. */
  setTheme(key) {
    return __async(this, null, function* () {
      const cfg = yield loadBrandConfig(key);
      const root = document.documentElement;
      Object.entries(cfg.cssVars || {}).forEach(([k, v]) => root.style.setProperty(k, v));
      root.setAttribute("data-theme", key);
      injectFontFaces(cfg.fontFaces);
      this.active.set(key);
      try {
        localStorage.setItem("txb.theme", key);
      } catch {
      }
      root.classList.add("txb-theme-transition");
      window.setTimeout(() => root.classList.remove("txb-theme-transition"), 150);
      console.log(`Theme switched to: ${key}`);
    });
  }
  /** Call once on app start (or header init) */
  initFromStorage() {
    return __async(this, null, function* () {
      const stored = localStorage.getItem("txb.theme") || "trexis";
      yield this.setTheme(stored);
    });
  }
  static \u0275fac = function ThemeSwitcherService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThemeSwitcherService)();
  };
  static \u0275prov = /* @__PURE__ */ i02.\u0275\u0275defineInjectable({ token: _ThemeSwitcherService, factory: _ThemeSwitcherService.\u0275fac, providedIn: "root" });
};

// libs/ui/theme-system-config/src/lib/provide-brand-theme.ts
import { APP_INITIALIZER } from "@angular/core";
function provideBrandTheme(config) {
  const { preset, cssVars, fontFaces, options = {
    darkModeSelector: ".app-dark",
    cssLayer: { name: "primeng", order: "tailwind-base, primeng, tailwind-utilities" }
  }, ripple = true, inputStyle = "outlined" } = config;
  return [
    {
      provide: APP_INITIALIZER,
      multi: true,
      deps: [ThemeService],
      useFactory: (svc) => () => {
        svc.apply({
          preset,
          cssVars,
          fontFaces,
          options,
          ripple,
          inputStyle
        });
      }
    },
    providePrimeNG({
      theme: { preset, options },
      ripple,
      inputStyle
    })
  ];
}
export {
  ThemeService,
  ThemeSwitcherService,
  provideBrandTheme
};
//# sourceMappingURL=_trexis_theme_system_config.js.map
