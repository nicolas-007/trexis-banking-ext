# @trexis/theme-system-config

Angular theme system provider and services for the treXis UI. It wires tenant brand tokens (CSS variables) into your app and exposes simple APIs to set/switch themes.

## Install

```bash
npm install @trexis/theme-system-config
```

## Provide a tenant theme

Register your theme once at bootstrap:

```ts
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideBrandTheme } from '@trexis/theme-system-config';
import { myTenantTheme } from './theme/my-tenant-theme';

export const appConfig: ApplicationConfig = {
  providers: [
    ...provideBrandTheme(myTenantTheme)
  ]
};
```

## Define a theme

A theme is a simple object of CSS variables and optional metadata. Only include variables you want to override.

```ts
// theme/my-tenant-theme.ts
import { BrandThemeConfig } from '@trexis/theme-system-config';

export const myTenantTheme: BrandThemeConfig = {
  cssVars: {
    '--ds-brand-500': '#0045ff',
    '--ds-brand-600': '#0037cc',
    '--ds-text-primary': '#0f172a',
    '--ds-text-inverse': '#ffffff',
    '--ds-surface-0': '#ffffff',
    '--ds-surface-50': '#f8fafc'
  }
};
```

## Switch theme at runtime (optional)

```ts
import { inject } from '@angular/core';
import { ThemeSwitcherService } from '@trexis/theme-system-config';

export class SettingsComponent {
  private switcher = inject(ThemeSwitcherService);

  async onSwitchTheme(next: BrandThemeConfig) {
    await this.switcher.apply(next);
  }
}
```

## Tokens (common variables)

Use CSS custom properties throughout your app and the treXis UI SDK will pick them up automatically.

```css
:root {
  /* Brand */
  --ds-brand-500: #0045ff;
  --ds-brand-600: #0037cc;
  /* Text */
  --ds-text-primary: #0f172a;
  --ds-text-secondary: #475569;
  --ds-text-inverse: #ffffff;
  /* Surface */
  --ds-surface-0: #ffffff;
  --ds-surface-50: #f8fafc;
}
```

## Notes

- Works with Angular Standalone apps and libraries.
- Pairs with `@trexis/ui-sdk` components (tokens flow through automatically).
- No custom utility classes are required; everything is token‑driven.
