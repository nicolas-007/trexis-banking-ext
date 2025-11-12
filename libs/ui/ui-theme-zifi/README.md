# @trexis/ui-theme-zifi

Zifi tenant theme package: ships brand assets (icons, fonts) and CSS token defaults for use with `@trexis/ui-sdk`.

## Install

```bash
npm install @trexis/ui-theme-zifi
```

## Use with the theme system

```ts
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideBrandTheme } from '@trexis/theme-system-config';
import { zifiTheme } from '@trexis/ui-theme-zifi';

export const appConfig: ApplicationConfig = {
  providers: [
    ...provideBrandTheme(zifiTheme)
  ]
};
```

- Assets (SVGs, PNGs, fonts) are bundled via ng-packagr and available under the package’s `assets` path.
- Tokens are provided as CSS variables and are consumed by `@trexis/ui-sdk` automatically.
