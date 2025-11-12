# treXis UI SDK

Angular Standalone component library for building treXis banking microfrontends. The SDK ships theme‑ready UI and small, composable building blocks (atoms, molecules, organisms). No consumer utility CSS classes are required.

## Overview

- Standalone Angular components (no NgModules)
- Theme‑driven styling via CSS variables (design tokens)
- Works across multiple tenant brands without rebuilds
- PrimeNG wrapped components with a consistent API

## Install

```bash
npm install @trexis/ui-sdk
```

## Include global styles

Add the Styles Injector once in your root shell (it injects the SDK’s global CSS, tokens, and theme hooks):

```ts
// app.component.ts
import { Component } from '@angular/core';
import { StylesInjectorComponent } from '@trexis/ui-sdk';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StylesInjectorComponent],
  template: `
    <treXis-ui-sdk-styles />
    <router-outlet />
  `
})
export class AppComponent {}
```

## Theme integration

Provide your tenant theme once at bootstrap:

```ts
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideBrandTheme } from '@trexis/theme-system-config';
import { tenantTheme } from '@company/ui-theme-tenant';

export const appConfig: ApplicationConfig = {
  providers: [
    ...provideBrandTheme(tenantTheme)
  ]
};
```

## Using components

Import directly from the main entry point:

```ts
import {
  TxbAppShellComponent,
  TxbTopbarComponent,
  TxbTileButtonComponent,
  TxbToastHostComponent,
  TxbAccountDestinationPickerComponent,
  TxbLegalNameFormComponent,
  TxbRoutingNumberFormComponent,
  TxbAccountNumberFormComponent
} from '@trexis/ui-sdk';
```

Example usage:

```html
<!-- App shell layout -->
<txb-app-shell>
  <ng-container txbShellHeader>
    <txb-topbar brandName="My App" />
  </ng-container>
  <div txbShellMain>
    <router-outlet />
  </div>
</txb-app-shell>

<!-- Tile button (atom) -->
<txb-tile-button
  iconSrc="/assets/trexis/icons/tile-icon-person.svg"
  label="Personal Account"
  (clicked)="onSelect()"
/>

<!-- Toast host (drop once per shell) -->
<txb-toast-host />
```

Payments flow building blocks:

```html
<!-- Account destination picker (organism) -->
<txb-account-destination-picker
  [(accountKind)]="accountKind"
  [(accountType)]="accountType"
  (continue)="onContinue()"
/>

<!-- Legal name form (molecule) -->
<txb-legal-name-form
  [accountCategory]="accountCategory"
  (valueChange)="onNameChange($event)"
/>

<!-- Routing number form (molecule) -->
<txb-routing-number-form
  (valueChange)="onRoutingChange($event)"
/>

<!-- Account number form (molecule) -->
<txb-account-number-form
  [maxLength]="17"
  (valueChange)="onAccountChange($event)"
/>
```

## Styling & tokens

All styling is driven by CSS custom properties (tokens) provided by the active theme. Consumers do not need to apply any special utility classes.

Common tokens (examples):

```css
/* Brand */
--ds-brand-500; --ds-brand-600;
/* Surface */
--ds-surface-0; --ds-surface-50; --ds-gray-200;
/* Typography */
--ds-text-primary; --ds-text-secondary; --ds-text-inverse;
```

## PrimeNG integration

The SDK wraps PrimeNG components and exposes simple inputs/outputs aligned with Angular patterns:

```ts
import { Component, EventEmitter, Output, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'txb-button',
  standalone: true,
  imports: [ButtonModule],
  template: `<p-button [label]="label" [severity]="severity" (onClick)="clicked.emit($event)"></p-button>`
})
export class TxbButtonComponent {
  @Input() label = '';
  @Input() severity: 'primary' | 'secondary' = 'primary';
  @Output() clicked = new EventEmitter<Event>();
}
```

## Build locally

```bash
# Build CSS utilities (Tailwind)
nx run ui-sdk:tw:build

# Build library
nx build ui-sdk
```

## Publish (local Verdaccio)

```bash
# start local registry (from repo root)
npm run verdaccio:start
npm run registry:local

# publish built package
cd dist/libs/ui/ui-sdk
npm publish --registry http://localhost:4873 --access public

# restore
npm run registry:reset
npm run verdaccio:stop
```

## License

MIT
