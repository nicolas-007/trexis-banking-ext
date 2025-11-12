# treXis Web App SDK · Phase-2

## Libs submodule: quickstart

This repo uses a `libs/` git submodule for shared UI/SDK packages. If you plan to work on or consume libraries locally, follow these steps.

### Clone with submodules

```bash
git clone --recurse-submodules <repository-url>
# If already cloned:
git submodule update --init --recursive
```

### Run locally

```bash
npm install
npm run serve:payments   # or serve:accounts, serve:workspaces, etc.
```

Changes under `libs/` are referenced by Nx directly—no publish required while developing locally.

### Provide shared hosts

- CDK overlay bridge (no PrimeNG dependency):
  ```ts
  import { provideTxbDialogBridge } from '@trexis/ui-sdk';
  providers: [ provideTxbDialogBridge() ]   // do not spread
  ```
- PrimeNG toast host:
  ```ts
  import { provideUiPrimengHost } from '@trexis/ui-primeng-host';
  providers: [ provideUiPrimengHost() ]
  ```
  Place once in your app shell:
  ```html
  <txb-primeng-toast-host />
  ```
  Then use the SDK toast service:
  ```ts
  import { TxbToastService } from '@trexis/ui-sdk';
  const toast = inject(TxbToastService);
  toast.success('Saved');
  ```

### Open overlays

```ts
import { TXB_DIALOG_OPEN, TxbCdkDialogComponent } from '@trexis/ui-sdk';
const open = inject(TXB_DIALOG_OPEN);
open(TxbCdkDialogComponent, {
  data: { component: AnyInnerComponent, props: { ... } },
  panelClass: ['cdk-overlay-dark-backdrop','bg-black/50'],
  closeOnBackdrop: true
});
```

More details in `docs/03_MFE,LIB,SDK-DEVELOPMENT/06_LIBS-SUBMODULE.md`.

**Angular 19 + Nx 20 · esbuild · Native Federation · Config-Driven Architecture**

A complete micro-frontend platform with **config-driven SDKs**, **ports & adapters architecture**, **GraphQL integration**, and **pure Tailwind CSS theming**. Host applications dynamically load remote modules with zero hardcoded configuration—everything driven by `tenant-config.json`.

## Phase-2 Highlights

- **Config-Driven**: Single `tenant-config.json` drives theme, identity, GraphQL endpoints—zero hardcoded values
- **Business SDKs**: Ports & adapters pattern with type-safe DI (Accounts Transactions, Workspace, Notifications)
- **GraphQL Integration**: Centralized Apollo client with HTTP/WebSocket support
- **UI Features**: Smart components that bridge SDKs and presentation (Accounts widget, Workspace switcher)
- **Pure Tailwind CSS**: Semantic utilities (`bg-surface-0`, `text-text-primary`) with theme CSS variables
- **Foundation SDK**: Entitlements, Feature Flags, REST Gateway interceptor
- **DI-Aware Providers**: Factory pattern with `inject()` for runtime config resolution
- **Federation-Safe**: Singleton sharing across host and remotes with proper injector hierarchy

## Complete Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    Theme-Driven System                          │
├─────────────────────────────────────────────────────────────────┤
│  Host Apps (small-business :4200, employee-banking :4300)      │
│  ├── provideBrandTheme(treXisTheme | zifiTheme)                │
│  │   ├── CSS Variables      # --ds-brand-500, --ds-logo-header │
│  │   ├── PrimeNG Preset     # Component theming               │
│  │   ├── Font Injection     # Self-hosted Montserrat          │
│  │   └── Logo Variables     # Data-URI SVGs                   │
│  ├── <treXis-ui-sdk-styles />  # Global CSS injection  │
│  └── MFE Shell (Header + Sidebar + Content)                   │
│                                                                 │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐   │
│  │   ui-header     │ │   ui-sidebar    │ │ accounts-trans  │   │
│  │     :4202       │ │     :4203       │ │ actions :4201   │   │
│  │                 │ │                 │ │                 │   │
│  │ <treXis-brand-  │ │ Uses UI SDK     │ │ Uses tiered UI SDK │   │
│  │  logo>          │ │ components      │ │ components:     │   │
│  │ Theme-driven    │ │ CSS variables   │ │ • atoms/        │   │
│  │ logo switching  │ │ only            │ │ • molecules/    │   │
│  │                 │ │                 │ │ • organisms/    │   │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘   │
│                     Dynamic Federation                          │
│          ┌──────────────────▼──────────────────┐               │
│          │         Remote MFE Renders          │               │
│          │            UI Library               │               │
│          │ @treXis/business-accounts-trans-ui  │               │
│          │  ├── Uses UI SDK Components         │               │
│          │  ├── Pure Composition + Layout CSS  │               │
│          │  └── Theme-Aware Styling            │               │
│          └──────────────────┬──────────────────┘               │
│                             │ consumes                          │
│          ┌──────────────────▼──────────────────┐               │
│          │           Business SDK              │               │
│          │ @treXis/business-accounts-trans-sdk │               │
│          │  ├── Domain Logic & Data Models     │               │
│          │  ├── API Abstractions               │               │
│          │  └── Self-Contained Providers       │               │
│          └──────────────────┬──────────────────┘               │
│                             │ depends on                       │
│    ┌────────────────────────┼────────────────────────┐         │
│    │                        │                        │         │
│┌───▼───┐    ┌───▼───┐    ┌───▼───┐    ┌───▼───┐    ┌───▼───┐ │
││Identity│    │ Data  │    │ State │    │GraphQL│    │UI SDK │ │
││Platform│    │Platform│    │Platform│    │Platform│    │ CSS  │ │
││  SDK   │    │  SDK  │    │  SDK  │    │  SDK  │    │(Theme)│ │
││ (Auth) │    │(Models)│    │(State)│    │(Client)│    │       │ │
│└───────┘    └───────┘    └───────┘    └───────┘    └───────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### **SDK Dependency Chain**

The architecture follows a clear dependency hierarchy:

**1. Theme Layer**
- **Host Applications** configure themes via `provideBrandTheme()`
- **UI SDK** provides CSS injection and component library
- **Theme Packages** define brand tokens, fonts, and logos

**2. Presentation Layer** 
- **Remote MFEs** render UI Library components
- **UI Libraries** consume Business SDKs and use UI SDK components
- **Pure composition** with minimal layout CSS

**3. Business Layer**
- **Business SDKs** provide domain-specific logic and data models
- **API abstractions** hide platform complexity from UI
- **Self-contained providers** ensure proper dependency injection

**4. Platform Layer**
- **Platform SDKs** provide shared infrastructure services
- **Identity SDK**: Multi-IDP authentication and authorization (Okta/Auth0, Keycloak, Azure Entra, Transmit)
- **Data Model SDK**: Shared types and data structures  
- **State SDK**: Application state management
- **GraphQL SDK**: API client and caching

**Dependency Flow:** `UI Library → Business SDK → Platform SDKs`
**Theme Flow:** `Theme Provider → CSS Variables → All Components`

## Multi-IDP Authentication System

### **Complete Authentication Architecture**

The **Identity SDK** (`@treXis/platform-identity-shared-sdk`) provides a unified authentication facade supporting **multiple Identity Providers** with runtime switching capability:

**Supported IDPs:**
- **Okta** (currently using Auth0 dev environment)
- **Keycloak** (self-hosted)
- **Azure Entra ID** (Microsoft)
- **Transmit Security**

### **Authentication Flow**

```typescript
// Host app configuration (app.config.ts)
import { provideIdentitySdk, identityAuthInterceptor } from '@treXis/platform-identity-shared-sdk';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([identityAuthInterceptor])),
    ...provideIdentitySdk({
      configUrl: '/.well-known/tenant-config.json',
      defaultIdp: 'okta'  // or 'entra', 'keycloak', 'transmit'
    })
  ],
};
```

### **Runtime IDP Switching**

```typescript
// In any component or service (MFE or host)
const identity = (window as any).__treXis_identity_client__ as IdentityClient;

// Switch between IDPs at runtime
identity.withIdp('okta').login();
identity.withIdp('entra').login();
identity.withIdp('keycloak').login();
identity.withIdp('transmit').login();

// Check authentication status
const isAuthenticated = await identity.isAuthenticated();
const accessToken = await identity.getAccessToken();
const user = await identity.getUser();
```

### **Route Protection**

```typescript
// Protected routes with authentication guards
import { CallbackComponent, authCanMatch, authCanActivate } from '@treXis/platform-identity-shared-sdk';

export const appRoutes: Routes = [
  // Public callback route
  { path: 'auth/callback', component: CallbackComponent },
  
  // Protected application routes
  {
    path: '',
    component: ShellComponent,
    canMatch: [authCanMatch],        // Prevents route loading for unauthenticated users
    canActivate: [authCanActivate],  // Blocks navigation for unauthenticated users
    children: [
      { path: 'accounts', loadChildren: () => /* ... */ },
      { path: 'payments', loadChildren: () => /* ... */ }
    ]
  }
];
```

### **Tenant Configuration**

Each host app defines its IDP configurations in `.well-known/tenant-config.json`:

```json
{
  "tenant": "small-business",
  "defaultIdp": "okta",
  "idps": {
    "okta": {
      "issuer": "https://treXis-development.us.auth0.com",
      "clientId": "4PF4jxSMdg7IPbjAQtTRd3TkEVOiJhld",
      "redirectUri": "{{origin}}/auth/callback",
      "scope": "openid profile email offline_access",
      "customAuthParams": { "audience": "https://treXis-development.us.auth0.com/api/v2/" }
    },
    "entra": {
      "issuer": "https://login.microsoftonline.com/{tenant-id}/v2.0",
      "clientId": "3b8d0f57-472c-4d02-b7f1-3f9ba1b297ff",
      "redirectUri": "{{origin}}/auth/callback",
      "scope": "openid profile email user.read api://{client-id}/xbanking"
    }
  }
}
```

### **MFE Integration**

**Micro-frontends automatically inherit authentication** via shared singleton:

```typescript
// In any remote MFE component
export class RemoteAuthSwitcherComponent {
  private identity = (window as any).__treXis_identity_client__ as IdentityClient;

  async login() {
    await this.identity.login({ redirectPath: location.pathname });
  }

  async logout() {
    await this.identity.logout();
  }

  switchToEntra() {
    this.identity.withIdp('entra');
  }
}
```

### **HTTP Interceptor**

All HTTP requests automatically include authentication headers:

```typescript
// Automatically configured via provideIdentitySdk()
export const identityAuthInterceptor: HttpInterceptorFn = async (req, next) => {
  const identity = (window as any).__treXis_identity_client__;
  const token = await identity?.getAccessToken();
  return next(token ? req.clone({ 
    setHeaders: { Authorization: `Bearer ${token}` } 
  }) : req);
};
```

### **Federation Sharing**

Authentication is shared as a singleton across all MFEs:

```javascript
// federation.config.js (all apps)
module.exports = withNativeFederation({
  shared: {
    '@treXis/platform-identity-shared-sdk': { singleton: true, strictVersion: false },
    'angular-auth-oidc-client': { singleton: true, strictVersion: false },
  }
});
```

### **Key Authentication Features**

- **Runtime IDP Switching**: Change authentication provider without rebuilding
- **Universal Route Guards**: Protect all routes with `canMatch` + `canActivate`
- **Automatic Token Injection**: HTTP interceptor adds `Authorization` headers
- **MFE Authentication**: All remotes inherit authentication from host
- **Silent Token Renewal**: Background token refresh with `refresh_token`
- **Redirect Preservation**: Return users to intended page after login
- **Cross-MFE State**: BroadcastChannel synchronizes auth state
- **Dual Transport Support**: OIDC tokens (`'oidc'`) and HttpOnly cookies (`'cookie'`)
- **Enhanced Security**: PKCE, CSRF protection, and secure cookie handling

> **For complete Identity System documentation, see:**
> - **[Documentation Index](./docs/IDENTITY-INDEX.md)** - Complete guide to all identity docs
> - **[Quick Reference](./docs/IDENTITY-QUICK-REFERENCE.md)** - Fast setup and common patterns  
> - **[Full Documentation](./docs/IDENTITY-SYSTEM.md)** - Comprehensive system guide

## Stack & Versions

- **Node.js**: 20+
- **Package Manager**: npm (not pnpm)
- **Nx**: 20.5.0
- **Angular**: 19.2.0
- **Native Federation**: 19.0.23
- **Builder**: esbuild (Application Builder)
- **Testing**: Jest + Playwright
- **Styling**: Theme-driven CSS variables + PrimeNG presets + UI SDK
- **UI SDK**: Atomic design (Atoms/Molecules/Organisms) with secondary entry points

## Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
npm install --legacy-peer-deps
```

### 2. Start Development Servers

```bash
# Terminal 1: Start all MFEs
npx nx serve accounts-transactions &    # Remote :4201
npx nx serve ui-header &                # Header :4202  
npx nx serve ui-sidebar &               # Sidebar :4203

# Terminal 2: Start host application
npx nx serve small-business-banking     # Host :4200

# Or start employee banking host
npx nx serve employee-banking           # Host :4300
```

### 3. Access Applications

- **Small Business (treXis Theme)**: http://localhost:4200/accounts-transactions
- **Employee Banking (Alternative)**: http://localhost:4300/accounts-transactions  
- **Remote Standalone**: http://localhost:4201 (for testing)
- **Header MFE**: http://localhost:4202
- **Sidebar MFE**: http://localhost:4203

### Dual Multi-Tenant Support

The SDK supports **two complementary multi-tenant approaches**:

#### **Approach 1: Theme-Driven Multi-Tenant (Recommended)**

**Instant brand switching** with complete UI SDK integration - **same UI components, different branding**:

**Tenant A Theme:**
- Blue brand colors (#1a365d primary, #4299e1 accent)
- Custom typography family
- Tenant A logo and branding assets
- Complete PrimeNG component theming

**Tenant B Theme:**  
- Purple brand colors (#553c9a primary, #9f7aea accent)
- Custom typography family
- Tenant B logo and branding assets
- Same component library with different colors

**Switch themes instantly** by changing the host app provider:
```typescript
// Tenant A theme
...provideBrandTheme(tenantATheme)

// Tenant B theme  
...provideBrandTheme(tenantBTheme)
```

**Result:** All MFEs, components, logos, and fonts update automatically!

#### **Approach 2: UI Replacement Multi-Tenant**

**Complete UI customization** using Angular file replacement - **different UI components per tenant**:

```bash
# Default treXis UI
npx nx serve accounts-transactions

# Zifi custom UI (different components)
npx nx serve accounts-transactions --configuration=zifi
```

Both approaches can be combined: use **theme-driven** for brand variations and **UI replacement** for completely different user experiences.

## Complete Project Structure

```
treXis-web-app-sdk/
├── apps/
│   ├── small-business-banking/          # Host App 1 (:4200) - treXis theme
│   ├── employee-banking/                # Host App 2 (:4300) - Alternative theme
│   ├── accounts-transactions/           # Remote MFE (:4201)
│   ├── ui-header/                       # Header MFE (:4202) - Theme-driven logo
│   └── ui-sidebar/                      # Sidebar MFE (:4203) - Navigation
├── libs/
│   ├── platform/                        # Platform SDKs (shared)
│   │   ├── identity-shared-sdk/         # Authentication & authorization
│   │   ├── data-model-shared-sdk/       # Data types & models
│   │   ├── state-shared-sdk/            # State management
│   │   └── api-client-graphql-shared-sdk/ # GraphQL client
│   ├── business/                        # Business SDKs (domain-specific)
│   │   ├── accounts-transactions-sdk/   # Accounts business logic
│   │   └── accounts-transactions-ui/    # Accounts UI widgets
│   ├── ui/                              # UI SDK & Theming
│   │   ├── ui-sdk/                      # Complete UI SDK
│   │   │   ├── src/
│   │   │   │   ├── lib/                 # Root utilities
│   │   │   │   │   ├── styles-injector.component.ts  # CSS injection
│   │   │   │   │   └── brand-logo.component.ts       # Theme logos
│   │   │   │   ├── atoms/               # Atoms
│   │   │   │   │   ├── icon-button/     # TxbIconButtonComponent
│   │   │   │   │   ├── pill/            # TxbPillComponent
│   │   │   │   │   └── brand-logo/      # TxbBrandLogoComponent
│   │   │   │   ├── molecules/           # Molecules
│   │   │   │   │   ├── card/            # TxbCardComponent
│   │   │   │   │   └── card-list-item/  # TxbCardListItemComponent
│   │   │   │   ├── organisms/           # Organisms  
│   │   │   │   │   ├── app-shell/       # TxbAppShellComponent
│   │   │   │   │   ├── section-header/  # TxbSectionHeaderComponent
│   │   │   │   │   ├── topbar/          # TxbTopbarComponent
│   │   │   │   │   └── card-list/       # TxbCardListComponent
│   │   │   │   └── styles/
│   │   │   │       └── ds-globals.css   # Foundation CSS + PrimeIcons
│   │   │   └── README.md                # Component library docs
│   │   ├── theme-system-config/         # 🎛️ Theme Infrastructure
│   │   │   ├── provide-brand-theme.ts   # Theme provider function
│   │   │   ├── theme.service.ts         # CSS vars + font injection
│   │   │   └── types.ts                 # Theme configuration types
│   │   ├── ui-theme-treXis/             # 🎨 treXis Brand Theme
│   │   │   ├── src/lib/theme.ts         # Complete treXis config
│   │   │   └── src/assets/fonts/        # Self-hosted Montserrat
│   │   └── ui-theme-zifi/               # 🎨 Zifi Brand Theme
│   │       ├── src/lib/theme.ts         # Complete Zifi config  
│   │       └── src/assets/fonts/        # Self-hosted Montserrat
│   └── tenants/                         # Tenant-specific configurations
│       └── zifi/                        # Zifi tenant overrides
├── docs/                                # 📚 Complete Documentation
│   ├── UI-SDK-IMPLEMENTATION.md        # Atomic design guide
│   ├── THEMING-SYSTEM.md               # Theme system architecture
│   ├── GETTING-STARTED.md              # Quick start guide
│   └── *.md                            # Additional guides
└── tools/                              # Build tools and configs
```

## 🛠️ Development Commands

```bash
# Build UI SDK and theme libraries
npx nx build ui-sdk
npx nx build ui-theme-treXis
npx nx build ui-theme-zifi
npx nx build theme-system-config

# Build business libraries  
npx nx build accounts-transactions-sdk
npx nx build accounts-transactions-ui

# Serve complete MFE system
npx nx serve small-business-banking &    # Host :4200
npx nx serve accounts-transactions &     # Remote :4201  
npx nx serve ui-header &                 # Header :4202
npx nx serve ui-sidebar &                # Sidebar :4203

# Alternative: Employee banking host
npx nx serve employee-banking            # Host :4300

# Run tests
npx nx test ui-sdk
npx nx test accounts-transactions-ui
npx nx e2e small-business-banking-e2e

# Lint all projects
npx nx run-many -t lint

# Build for production
npm run build:all
```

## 🎨 UI SDK Features

### Complete Atomic Design Architecture

Our UI SDK follows **atomic design principles** with three tiers:

**🔹 Atoms - Basic Building Blocks:**
```typescript
import { TxbIconButtonComponent } from '@trexis/ui-sdk-atoms/icon-button';
import { TxbPillComponent } from '@trexis/ui-sdk-atoms/pill';
import { TxbBrandLogoComponent } from '@trexis/ui-sdk-atoms/brand-logo';

// Usage: Single-purpose interactive elements
<txb-icon-button icon="pi pi-bars" [active]="isMenuOpen"></txb-icon-button>
<txb-pill [active]="isSelected" (toggled)="onSelect()">Filter Label</txb-pill>
<txb-brand-logo variant="header" alt="Brand Logo"></txb-brand-logo>
```

**🔸 Molecules - Small Combinations:**
```typescript
import { TxbCardComponent } from '@trexis/ui-sdk-molecules/card';
import { TxbCardListItemComponent } from '@trexis/ui-sdk-molecules/card-list-item';

// Usage: Composed from atoms with specific functionality
<txb-card variant="txb-card--hover">Content with consistent styling</txb-card>
<txb-card-list-item [title]="account.name" [amount]="account.balance"></txb-card-list-item>
```

**🔶 Organisms - Complex Compositions:**
```typescript
import { TxbAppShellComponent } from '@trexis/ui-sdk-organisms/app-shell';
import { TxbSectionHeaderComponent } from '@trexis/ui-sdk-organisms/section-header';
import { TxbTopbarComponent } from '@trexis/ui-sdk-organisms/topbar';
import { TxbCardListComponent } from '@trexis/ui-sdk-organisms/card-list';

// Usage: Complex layout patterns with content projection
<txb-app-shell>
  <ng-container txbShellHeader>
    <txb-topbar brandName="My App"></txb-topbar>
  </ng-container>
  <div txbShellMain>
    <txb-section-header title="Accounts">
      <txb-pill [active]="filter === 'all'">All</txb-pill>
    </txb-section-header>
    <txb-card-list [items]="accountItems"></txb-card-list>
  </div>
</txb-app-shell>
```

**🏗️ Architecture Benefits:**
- **Composability**: Atoms combine into molecules, molecules into organisms
- **Consistency**: All tiers use the same CSS variable foundation
- **Reusability**: Each tier can be used independently across MFEs
- **Maintainability**: Clear hierarchy with single responsibility per tier
- **Theme Compatibility**: All tiers automatically inherit theme styling

### Theme-Driven Logo System

Logos automatically switch with themes using data-URI SVGs:

```html
<!-- Header component -->
<treXis-brand-logo variant="header" alt="Brand"></treXis-brand-logo>

<!-- Compact mark -->
<treXis-brand-logo variant="mark" alt="Brand mark"></treXis-brand-logo>
```

### Self-Hosted Font Management

Themes include complete font configurations with preloading:

```typescript
export const treXisFontFaces: BrandFontFace[] = [
  {
    family: 'Montserrat',
    weight: '100 900',
    style: 'normal',
    src: [{ url: '/assets/treXis/fonts/Montserrat-VariableFont_wght.ttf' }],
    preload: true
  }
];
```

## 🏢 Multi-Tenant Architecture

The SDK provides **comprehensive multi-tenant support** with two complementary approaches:

### **1. Theme-Driven Multi-Tenant (CSS Variables)**

**Use Case:** Same UI components with different branding (colors, fonts, logos)

**How it works:**
- Host app configures theme: `provideBrandTheme(treXisTheme | zifiTheme)`
- CSS variables update: `--ds-brand-500`, `--ds-logo-header`, `--ds-font-family`
- All components automatically inherit new styling
- **Zero rebuilds required** - instant theme switching

**Example:**
```typescript
// treXis configuration
...provideBrandTheme(treXisTheme)  // Teal colors + treXis logo

// Zifi configuration  
...provideBrandTheme(zifiTheme)    // Purple colors + Zifi logo
```

**Benefits:**
- ✅ **Instant switching** - no rebuilds needed
- ✅ **Consistent UX** - same components, different branding
- ✅ **Maintainable** - single component library
- ✅ **Performance** - shared component bundles

### **2. UI Replacement Multi-Tenant (File Replacement)**

**Use Case:** Completely different UI experiences per tenant

**How it works:**
- Angular file replacement swaps UI libraries at build time
- Different tenants can have completely custom components
- Same Business and Platform SDKs for all tenants
- Build-time configuration determines which UI loads

**Example:**
```bash
# treXis UI (default components)
npx nx serve accounts-transactions

# Zifi UI (custom components)  
npx nx serve accounts-transactions --configuration=zifi
```

**Benefits:**
- ✅ **Complete customization** - different UX per tenant
- ✅ **SDK reuse** - shared business logic
- ✅ **Tenant isolation** - independent UI development
- ✅ **Flexible deployment** - different builds per tenant

### **3. Hybrid Approach (Best of Both)**

**Combine both approaches** for maximum flexibility:

1. **Use theme-driven** for brand variations (colors, logos, fonts)
2. **Use UI replacement** for fundamentally different UX patterns
3. **Share Design System components** where possible
4. **Custom components** only where needed

**Example Scenario:**
- **treXis**: Standard banking UI with treXis theme
- **Zifi**: Different layout + Zifi theme
- **Enterprise**: Custom dashboard + Enterprise theme

## ✨ Key Features & Benefits

### 🎨 **Complete Theme-Driven System**
- **Instant Brand Switching**: Change one provider, all MFEs update automatically
- **CSS Variable Foundation**: All styling driven by theme tokens
- **Self-Hosted Assets**: Fonts and logos controlled by theme system
- **PrimeNG Integration**: Automatic component theming via presets

### 🧩 **Atomic UI SDK**
- **Atomic Design**: Atoms → Molecules → Organisms  
- **Secondary Entry Points**: Tree-shakable imports for optimal bundles
- **Encapsulated Styling**: Each component owns its CSS
- **Theme Compatibility**: All components work with any brand theme

### 🏢 **Dual Multi-Tenant Support**
- **Theme-Driven**: Same components, different branding (instant switching)
- **UI Replacement**: Different components per tenant (build-time switching)
- **Hybrid Approach**: Mix both strategies for maximum flexibility
- **Shared SDKs**: All tenants use same business logic and platform services

### 🚀 **Microfrontend Excellence**
- **Native Federation**: Dynamic module loading with Angular 19
- **Zero Coupling**: MFEs remain brand-agnostic
- **Shared Dependencies**: Optimized bundle sharing
- **Independent Deployment**: Each MFE can be deployed separately

### 🔧 **Developer Experience**
- **TypeScript Strict**: Full type safety across all libraries
- **Hot Reload**: Instant development feedback
- **Comprehensive Documentation**: Complete guides and examples
- **Consistent API**: Predictable patterns across all components

## 📖 Documentation

### **Phase-2: SDK & Architecture Guides**
- **[🔧 Creating Business SDKs](./docs/CREATE-SDK.md)** - Ports & adapters pattern with DI, facades, and federation
- **[🔌 GraphQL Client SDK](./docs/API-CLIENT-GRAPHQL-SHARED-SDK.md)** - Apollo setup, named clients, troubleshooting
- **[🧩 UI Features](./docs/UI-FEATURES.md)** - Smart components for MFEs (Accounts widget, Workspace switcher)
- **[⚙️ Configuration Guide](./docs/CONFIGURATION.md)** - Tenant config pattern, DI-aware providers, federation setup

### **Core System Guides**
- **[🚀 Getting Started](./docs/GETTING-STARTED.md)** - Quick setup and demo walkthrough
- **[🎨 Theming System](./docs/THEMING-SYSTEM.md)** - Complete theme system architecture with CSS variables, fonts, and logos
- **[🎯 UI SDK Implementation](./docs/UI-SDK-IMPLEMENTATION.md)** - Pure Tailwind CSS with semantic utilities and theme integration

### **Identity & Security**
- **[🔐 Identity System](./docs/IDENTITY-SYSTEM.md)** - Multi-IDP auth, PKCE flow, cookie transport
- **[📋 Identity Quick Reference](./docs/IDENTITY-QUICK-REFERENCE.md)** - Fast setup and common patterns
- **[🔑 Identity API](./docs/IDENTITY-API.md)** - Complete API reference

### **Multi-Tenant Support**
- **[🏢 Tenant UI Pattern](./docs/TENANT-UI-PATTERN.md)** - UI replacement multi-tenant with file replacement (different components per tenant)
- **[🎨 Theme-Driven Multi-Tenant](./docs/THEMING-SYSTEM.md#complete-brand-switching)** - CSS variable-driven theming (same components, different branding)

### **Development Guides** 
- **[📱 Creating Host Applications](./docs/CREATE-HOST.md)** - Step-by-step guide for new host apps
- **[🧩 Creating Remote MFEs](./docs/CREATE-REMOTE.md)** - How to build new micro-frontends  
- **[📦 Creating Libraries](./docs/CREATE-LIBRARY.md)** - Platform SDKs, Business SDKs, and UI components

## 🏃‍♂️ Running Tests

```bash
# Unit tests for specific project
npx nx test accounts-transactions-ui
npx nx test business-accounts-transactions-sdk

# E2E tests
npx nx e2e small-business-banking-e2e
npx nx e2e employee-banking-e2e

# Test all projects
npx nx run-many -t test

# Coverage
npx nx test accounts-transactions-ui --coverage
```

## 📦 Building for Production

```bash
# Build all libraries first (required)
npm run build:libs

# Build applications
npm run build:apps

# Or build everything
npm run build:all

# Build specific components
npx nx build accounts-transactions --configuration=production
npx nx build small-business-banking --configuration=production
```

## 🚢 Publishing Libraries

```bash
# Initialize release management (one-time)
npx nx g @nx/release:init

# Version libraries (alpha releases)
npm run release:version

# Publish to registry  
npm run release:publish

# Manual versioning
npx nx release version --projects=ui-accounts-transactions --specifier=patch
npx nx release publish --projects=ui-accounts-transactions
```

## 🔍 Troubleshooting

### Common Issues

1. **Port Conflicts**
   ```bash
   # Kill processes using ports
   npx kill-port 4200 4201 4300
   
   # Check what's running
   lsof -i :4200
   ```

2. **Build Errors**
   ```bash
   # Clear Nx cache
   npx nx reset
   
   # Clean rebuild
   rm -rf node_modules dist
   npm install
   npm run build:all
   ```

3. **Federation Issues**
   ```bash
   # Verify remote is accessible
   curl http://localhost:4201/remoteEntry.json
   
   # Check federation manifest
   curl http://localhost:4200/assets/federation.manifest.json
   ```

4. **Library Import Errors**
   ```bash
   # Verify TypeScript paths
   npx nx show project ui-accounts-transactions
   
   # Build libraries before apps
   npm run build:libs
   ```

### Debug Mode

Enable verbose federation logging:

```javascript
// In federation.config.js
module.exports = withNativeFederation({
  // ... existing config
  dev: {
    verbose: true
  }
});
```

### Performance Monitoring

```bash
# Analyze bundle sizes
npx nx build accounts-transactions --stats-json
npx webpack-bundle-analyzer dist/apps/accounts-transactions/stats.json

# Build time analysis
npx nx build accounts-transactions --verbose
```

## 📝 Available Scripts

Add these to your `package.json`:

```json
{
  "scripts": {
    "serve:all": "concurrently \"npm run serve:mfes\" \"npm run serve:host\"",
    "serve:mfes": "concurrently \"npx nx serve accounts-transactions\" \"npx nx serve ui-header\" \"npx nx serve ui-sidebar\"",
    "serve:host": "npx nx serve small-business-banking",
    "serve:host2": "npx nx serve employee-banking",
    "build:ui-sdk": "npx nx build ui-sdk && npx nx build ui-theme-treXis && npx nx build ui-theme-zifi && npx nx build theme-system-config",
    "build:libs": "npm run build:ui-sdk && npx nx run-many -t build -p platform-identity-shared-sdk,platform-data-model-shared-sdk,platform-state-shared-sdk,platform-api-client-graphql-shared-sdk,business-accounts-transactions-sdk,accounts-transactions-ui",
    "build:apps": "npx nx run-many -t build -p accounts-transactions,small-business-banking,employee-banking,ui-header,ui-sidebar",
    "build:all": "npm run build:libs && npm run build:apps",
    "test:all": "npx nx run-many -t test",
    "lint:all": "npx nx run-many -t lint",
    "clean": "npx nx reset && rm -rf node_modules dist",
    "theme:treXis": "echo 'Switch host app.config.ts to use treXisTheme'",
    "theme:zifi": "echo 'Switch host app.config.ts to use zifiTheme'",
    "release:version": "npx nx release version --projects=ui-sdk,ui-theme-treXis,ui-theme-zifi,theme-system-config,platform-identity-shared-sdk,platform-data-model-shared-sdk,platform-state-shared-sdk,platform-api-client-graphql-shared-sdk,business-accounts-transactions-sdk,accounts-transactions-ui --specifier=prerelease --preid=alpha",
    "release:publish": "npx nx release publish --projects=ui-sdk,ui-theme-treXis,ui-theme-zifi,theme-system-config,platform-identity-shared-sdk,platform-data-model-shared-sdk,platform-state-shared-sdk,platform-api-client-graphql-shared-sdk,business-accounts-transactions-sdk,accounts-transactions-ui --tag=alpha"
  }
}
```

## 🏗️ Architecture Principles

### Core Design Principles
- **Theme-First Architecture**: All styling driven by CSS variables and theme providers
- **Atomic Design Organization**: Clear component hierarchy (Primitives/Components/Patterns)
- **Zero MFE Coupling**: Business logic and UI remain brand-agnostic
- **CSS Variable Foundation**: Enable instant theme switching without rebuilds
- **Self-Contained Components**: Each component encapsulates its own styling

### Technical Principles
- **Separation of Concerns**: Theme → UI SDK → Business Logic → Platform
- **Dependency Direction**: UI → Business → Platform (never reverse)
- **Self-Contained Providers**: UI components include all necessary providers
- **Dynamic Loading**: Hosts dynamically load remotes at runtime
- **Shared Dependencies**: Angular core libraries shared across federation
- **TypeScript Strict**: Full type safety across all libraries

### Scalability Principles
- **Secondary Entry Points**: Tree-shakable component imports
- **Brand Extension**: Easy to add new themes without touching MFEs
- **Component Reusability**: UI SDK components work across all MFEs
- **Performance Optimization**: Font preloading, CSS injection, and bundle optimization

## 🎨 UI SDK Documentation

The treXis UI SDK is a comprehensive component library built on Atomic Design principles:

### 📖 Documentation

- **[UI SDK README](./libs/ui/ui-sdk/README.md)** - Quick start and overview
- **[Architecture Guide](./libs/ui/ui-sdk/docs/ARCHITECTURE.md)** - System architecture and design
- **[BEM Conventions](./libs/ui/ui-sdk/docs/BEM-CONVENTIONS.md)** - CSS naming standards
- **[Token System](./libs/ui/ui-sdk/docs/TOKEN-SYSTEM.md)** - CSS variable documentation
- **[Component Guide](./libs/ui/ui-sdk/docs/COMPONENT-GUIDE.md)** - Usage examples and patterns
- **[Atomic Design](./libs/ui/ui-sdk/docs/ATOMIC-DESIGN.md)** - Component hierarchy principles

### 🧬 Component Structure

```
@treXis/ui-sdk/
├── atoms/           # 🔹 Basic building blocks (pill, icon-button, brand-logo)
├── molecules/       # 🔸 Small combinations (card, card-list-item)
└── organisms/       # 🔶 Complex compositions (app-shell, topbar, card-list)
```

### 🎯 Key Features

- **✅ Atomic Design**: Clear component hierarchy (Atoms/Molecules/Organisms/Features)
- **✅ TXB Namespace**: `txb-*` prefix for component selectors (federation-safe)
- **✅ Pure Tailwind CSS**: Semantic utilities with theme CSS variables (no custom classes)
- **✅ CSS Variables**: Theme-driven styling with `--ds-*` design tokens from ui-theme packages
- **✅ Config-Driven**: Zero hardcoded values—everything from `tenant-config.json`
- **✅ Tree Shaking**: Import only needed components for optimal bundles
- **✅ TypeScript**: Full type safety and IntelliSense support

### 🏷️ TXB Naming Convention

**`txb-`** = **T**re**X**is **B**rand (component namespace)

```typescript
// Component naming (Angular selectors)
TxbCardComponent              → <txb-card>
TxbPillComponent              → <txb-pill>
TxbAccountCardFullComponent   → <txb-account-card-full>

// Tailwind utilities (extended theme)
bg-surface-0          → var(--ds-surface-0)
text-text-primary     → var(--ds-text-primary)
border-gray-200       → var(--ds-gray-200)
text-accent-500       → var(--ds-accent-500)
```

**Why use `txb-` prefix?**
- **🛡️ Component namespace**: Prevents selector conflicts in microfrontend architecture
- **🎯 Clear ownership**: Immediately identifies TXB Design System components
- **📦 Federation-safe**: No naming collisions across MFEs
- **🔍 Debugging**: Easy to identify TXB components vs application code

## 📚 Additional Resources

- [Nx Documentation](https://nx.dev)
- [Angular Documentation](https://angular.dev) 
- [Native Federation](https://github.com/angular-architects/native-federation)
- [Micro-Frontend Architecture](https://micro-frontends.org/)
- [Angular Architecture Guide](https://angular.dev/guide/architecture)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass: `npm run test:all`
6. Run linting: `npm run lint:all`
7. Commit changes: `git commit -m 'Add amazing feature'`
8. Push to branch: `git push origin feature/amazing-feature`
9. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**🚀 Happy coding with treXis Web App SDK!**

*Built with ❤️ using Angular 19, Nx 20, and Native Federation*
