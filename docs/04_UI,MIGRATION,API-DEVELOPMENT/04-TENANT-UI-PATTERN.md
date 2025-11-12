# UI Replacement Multi-Tenant Pattern

This guide explains how to implement **completely different UI components per tenant** using Angular file replacement, while keeping the SDK layer unchanged. This complements the **theme-driven multi-tenant** system for cases requiring different UX patterns.

> **Note:** For brand variations (colors, fonts, logos) with the same UX, use the **[Theme-Driven Multi-Tenant](../THEMING-SYSTEM.md#complete-brand-switching)** approach instead.

## Overview

The UI replacement pattern allows tenants to have **completely different UI components** while sharing the same Business and Platform SDKs. This is ideal when tenants need fundamentally different user experiences, not just different branding.

### **When to Use This Pattern**

**Use UI Replacement for:**
- Completely different layouts or user flows
- Tenant-specific features or components  
- Different information architecture
- Unique UX requirements per tenant

**Use Theme-Driven Instead for:**
- Same UX with different colors/fonts/logos
- Brand variations with consistent components
- Instant switching without rebuilds
- Shared component maintenance

```
Remote (MFE) imports:
    ↓
Local ui-alias.ts (file replaced per tenant)
    ↓ switches between
┌─────────────────────┬─────────────────────┐
│ treXis UI (default) │ Zifi UI (tenant)    │
│ @treXis/ui-*        │ @zifi/ui-*          │
└─────────────────────┴─────────────────────┘
    ↓ both consume the same
@treXis/business-accounts-transactions-sdk
    ↓ which depends on
Platform SDKs (shared across all tenants)
```

## Architecture Benefits

- **Tenant Isolation**: Each tenant can customize their UI completely
- **SDK Reuse**: All tenants use the same Business and Platform SDKs
- **Build-Time Switching**: Choose tenant with configuration flags
- **Clean Separation**: Remote only imports a local alias file
- **Easy Deployment**: Same codebase serves different tenants

##  File Structure

```
apps/accounts-transactions/src/
├── ui-alias.ts                              # Default: treXis UI
├── ui-alias.zifi.ts                         # Zifi variant
└── app/remote-entry/
    └── remote-entry.component.ts            # Imports local alias

libs/
├── ui/
│   └── accounts-transactions/               # treXis default UI
└── tenants/
    └── zifi/
        └── ui-accounts-transactions/         # Zifi custom UI
```

## Implementation

### 1. Local Alias Files

The remote application uses local alias files that point to different UI libraries:

**Default (treXis):**
```typescript
// apps/accounts-transactions/src/ui-alias.ts
export { AccountsTransactionsWidgetComponent } from '@treXis/ui-accounts-transactions';
export const UI_BRAND = 'TREXIS';
```

**Zifi Variant:**
```typescript
// apps/accounts-transactions/src/ui-alias.zifi.ts
export { AccountsTransactionsWidgetComponent } from '@zifi/ui-accounts-transactions';
export const UI_BRAND = 'ZIFI';
```

### 2. Remote Entry Component

The remote imports from the local alias file:

```typescript
// apps/accounts-transactions/src/app/remote-entry/remote-entry.component.ts
import { Component } from '@angular/core';
import { CommonModule, NgComponentOutlet } from '@angular/common';
import { AccountsTransactionsWidgetComponent, UI_BRAND } from '../../ui-alias';

@Component({
  selector: 'treXis-remote-entry',
  standalone: true,
  imports: [CommonModule, NgComponentOutlet],
  template: `
    <ng-container *ngComponentOutlet="Widget"></ng-container>
    <p style="font-size:12px;color:#6b7280;margin-top:8px">brand: {{brand}}</p>
  `
})
export class RemoteEntryComponent {
  Widget = AccountsTransactionsWidgetComponent;
  brand = UI_BRAND; // Debug: shows which UI is loaded
}
```

### 3. File Replacement Configuration

Angular's build system swaps the local alias file based on configuration:

```jsonc
// apps/accounts-transactions/project.json
{
  "targets": {
    "esbuild": {
      "configurations": {
        "zifi": {
          "optimization": false,
          "extractLicenses": false,
          "sourceMap": true,
          "fileReplacements": [
            {
              "replace": "apps/accounts-transactions/src/ui-alias.ts",
              "with": "apps/accounts-transactions/src/ui-alias.zifi.ts"
            }
          ]
        }
      }
    }
  }
}
```

## Usage

### Running Different Tenant Configurations

**Default (treXis):**
```bash
npx nx run accounts-transactions:serve
# Serves on http://localhost:4201/ with treXis UI
# Shows: brand: TREXIS
```

**Zifi:**
```bash
npx nx run accounts-transactions:serve --configuration=zifi
# Serves on http://localhost:4201/ with Zifi UI  
# Shows: brand: ZIFI
```

### Host Integration

Both configurations run on the same port, making host integration seamless:

```bash
# Start remote (either configuration)
npx nx run accounts-transactions:serve --configuration=zifi

# Start host (loads whatever remote is on 4201)
npx nx run small-business-banking:serve

# Visit http://localhost:4200/accounts-transactions
# Will show the Zifi UI loaded from the remote
```

## Creating Tenant UI Libraries

### For Zifi Team

1. **Generate the tenant UI library:**
```bash
npx nx g @nx/angular:library libs/ui/tenants/zifi/ui-accounts-transactions \
  --publishable --importPath=@zifi/ui-accounts-transactions \
  --standalone=true --unitTestRunner=jest --linter=eslint
```

2. **Implement the component with Zifi branding:**
```typescript
// libs/ui/tenants/zifi/ui-accounts-transactions/src/lib/zifi-accounts-transactions-widget.component.ts
import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AccountsTransactionsApi,
  provideAccountsTransactionsSdk,
  Account
} from '@treXis/business-accounts-transactions-sdk';

@Component({
  selector: 'zifi-accounts-transactions-widget',
  standalone: true,
  imports: [CommonModule],
  providers: [...provideAccountsTransactionsSdk({ endpoint: '/graphql' }), AccountsTransactionsApi],
  template: `
    <div style="padding:20px; border: 2px solid #6366f1; border-radius: 12px; background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);">
      <div style="display: flex; align-items: center; margin-bottom: 16px;">
        <div style="width: 32px; height: 32px; background: #6366f1; border-radius: 6px; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
          <span style="color: white; font-weight: bold; font-size: 16px;">Z</span>
        </div>
        <h1 style="font-size: 24px; font-weight: 700; color: #1e293b; margin: 0;">Zifi Banking</h1>
      </div>
      
      <div style="background: white; border-radius: 8px; padding: 16px;">
        <h2 style="font-size: 18px; font-weight: 600; color: #334155; margin: 0 0 12px 0;">Your Accounts</h2>
        <ul style="list-style: none; padding: 0; margin: 0;">
          <li *ngFor="let a of accounts()" 
              style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f1f5f9;">
            <div>
              <div style="font-weight: 600; color: #1e293b;">{{ a.name }}</div>
              <div style="font-size: 14px; color: #64748b;">{{ a.number }}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-weight: 600; color: #1e293b;">{{ a.balance | number:'1.2-2' }} {{ a.currency }}</div>
            </div>
          </li>
        </ul>
        <small style="color: #64748b; margin-top: 12px; display: block;">
          Zifi UI → @treXis/business-accounts-transactions-sdk
        </small>
      </div>
    </div>
  `
})
export class ZifiAccountsTransactionsWidgetComponent implements OnInit {
  private api = inject(AccountsTransactionsApi);
  readonly accounts = signal<Account[]>([]);

  async ngOnInit() {
    this.accounts.set(await this.api.listAccounts());
  }
}
```

3. **Export with consistent naming:**
```typescript
// libs/ui/tenants/zifi/ui-accounts-transactions/src/public-api.ts
export { ZifiAccountsTransactionsWidgetComponent as AccountsTransactionsWidgetComponent } from './lib/zifi-accounts-transactions-widget.component';
export { provideAccountsTransactionsSdk } from '@treXis/business-accounts-transactions-sdk';
export const UI_BRAND = 'ZIFI';
```

```typescript
// libs/ui/tenants/zifi/ui-accounts-transactions/src/index.ts
export * from './public-api';
```

## Why This Approach Works

- **Simple**: Just local file replacement, no complex path mapping or wrapper libraries
- **Reliable**: Angular's file replacement is a standard, well-tested feature
- **Debuggable**: Easy to see which UI is loaded via `UI_BRAND` constant
- **Same Port**: Both configurations use port 4201, consistent for hosts
- **Tenant Isolation**: Zifi only edits their UI library, never touches SDK or remote code
- **Build-Time Safety**: TypeScript validates all imports and exports
- **No Caching Issues**: File replacement happens at build time, no runtime cache concerns

##  Switching Between Tenants

The beauty of this approach is its simplicity:

1. **Development**: Use `--configuration=zifi` to test Zifi UI
2. **Production**: Deploy different builds for different tenants
3. **Host Apps**: Always point to the same remote URL, get whichever tenant is deployed
4. **Debugging**: The `brand:` indicator clearly shows which tenant UI is active

This pattern scales to any number of tenants by adding more `ui-alias.{tenant}.ts` files and corresponding build configurations.

##  Integration with Theme-Driven System

The **UI replacement** and **theme-driven** multi-tenant approaches work together:

### **Hybrid Multi-Tenant Architecture**

```
┌─────────────────────────────────────────────────────────────────┐
│                    Tenant Strategy Matrix                       │
├─────────────────────────────────────────────────────────────────┤
│                    │  Same UX   │  Different UX                 │
├─────────────────────────────────────────────────────────────────┤
│ Same Components    │ Theme   │ Not applicable             │
│                    │ Variables  │                               │
├─────────────────────────────────────────────────────────────────┤
│ Different          │  Hybrid  │ UI Replacement             │
│ Components         │ Approach   │                               │
└─────────────────────────────────────────────────────────────────┘
```

### **Example: Hybrid Implementation**

**Scenario:** Zifi wants different layout **AND** Zifi branding

**Step 1:** Create custom Zifi UI components (this guide)
```typescript
// libs/ui/tenants/zifi/ui-accounts-transactions/src/lib/zifi-widget.component.ts
@Component({
  imports: [
    // Use UI SDK components for consistency where possible
    DsCardComponent,
    DsSectionHeaderComponent,
    // Custom components for unique UX
    ZifiCustomDashboard,
    ZifiCustomFilters
  ],
  template: `
    <!-- Different layout structure -->
    <zifi-custom-dashboard>
      <ds-section-header title="Zifi Accounts">
        <!-- Custom Zifi actions -->
      </ds-section-header>
      
      <!-- Custom Zifi components mixed with DS components -->
      <zifi-custom-filters></zifi-custom-filters>
      <ds-card><!-- Standard card with Zifi theme --></ds-card>
    </zifi-custom-dashboard>
  `
})
```

**Step 2:** Apply Zifi theme to host
```typescript
// Host app uses Zifi theme for branding
...provideBrandTheme(zifiTheme)  // Purple colors + Zifi logo
```

**Result:**
- **Custom Zifi layout** from UI replacement
- **Zifi branding** from theme system
- **Shared DS components** get Zifi styling automatically
- **Custom components** can use Zifi theme variables

### **Multi-Tenant Decision Tree**

```
Need different tenant experience?
├─ Just branding (colors/fonts/logos)?
│  └─ Use Theme-Driven Multi-Tenant
│     └─ Change provideBrandTheme() in host
├─ Different UX but some shared components?
│  └─  Use Hybrid Approach
│     ├─ UI replacement for custom components
│     └─ Theme system for shared components
└─ Completely different UX?
   └─ Use UI Replacement Multi-Tenant
      └─ Build different UI libraries per tenant
```

### **Benefits of Dual Approach**

1. **Flexibility**: Choose the right approach per use case
2. **Performance**: Theme-driven is faster for brand variations
3. **Customization**: UI replacement enables complete UX differences
4. **Maintainability**: Shared components where possible, custom where needed
5. **Scalability**: Add new tenants with either approach

---

*This UI replacement pattern provides complete tenant customization capabilities while maintaining the benefits of shared SDKs and optional UI SDK component reuse.*
