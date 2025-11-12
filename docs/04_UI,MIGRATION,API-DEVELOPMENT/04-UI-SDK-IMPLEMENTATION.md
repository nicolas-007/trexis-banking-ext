# TXB Design System Implementation Guide

This guide provides complete implementation details for the **TXB Design System** (treXis UI SDK) with atomic design architecture, theme-driven styling, and **pure Tailwind CSS utilities**. 

> **Note**: Prefer Tailwind utility classes with theme CSS variables. Minimal `txb-` helper classes may be used for structure and theming hooks.

## Complete Implementation Overview

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Host Application                             │
│  ┌─────────────────────────────────────────────────────────────┤
│  │ provideBrandTheme(tenantTheme)                              │
│  │ ├── CSS Variables             # --ds-brand-500, --ds-accent-500
│  │ ├── PrimeNG Preset            # Component theming           │
│  │ ├── Font Injection            # Self-hosted Montserrat      │
│  │ └── Logo Variables            # Data-URI SVGs               │
│  ├── <treXis-ui-sdk-styles />    # Global CSS injection        │
│  └─────────────────────────────────────────────────────────────┤
│  │                    MFE Shell (TxbAppShell)                  │
│  │  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐│
│  │  │   ui-header     │ │   ui-sidebar    │ │ accounts-trans  ││
│  │  │     (MFE)       │ │     (MFE)       │ │   actions (MFE) ││
│  │  │                 │ │                 │ │                 ││
│  │  │ <txb-topbar>    │ │ Uses UI SDK     │ │ Uses atomic UI SDK ││
│  │  │ <txb-brand-logo>│ │ components      │ │ components:     ││
│  │  │ Theme-driven    │ │ CSS variables   │ │ • atoms/        ││
│  │  │ logo switching  │ │ only            │ │ • molecules/    ││
│  │  │                 │ │                 │ │ • organisms/    ││
│  │  └─────────────────┘ └─────────────────┘ └─────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

##  Atomic Design Architecture

### Complete Directory Structure

```
libs/ui/ui-sdk/
├── src/
│   ├── index.ts                           # Main entry point
│   ├── lib/
│   │   └── styles-injector.component.ts   # Global CSS injection
│   ├── atoms/                             #  ATOMS
│   │   ├── brand-logo/
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-brand-logo.component.ts # Theme-aware logo
│   │   ├── icon-button/
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-icon-button.component.ts # Interactive button
│   │   └── pill/
│   │       ├── public-api.ts              # Export
│   │       └── txb-pill.component.ts      # Filter/tag element
│   ├── molecules/                         #  MOLECULES
│   │   ├── card/
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-card.component.ts      # Content container
│   │   └── card-list-item/
│   │       ├── public-api.ts              # Export
│   │       └── txb-card-list-item.component.ts # List row element
│   ├── organisms/                         #  ORGANISMS
│   │   ├── app-shell/
│   │   │   ├── package.json               # Secondary entry point
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-app-shell.component.ts # Complete layout
│   │   ├── topbar/
│   │   │   ├── public-api.ts              # Export
│   │   │   ├── txb-topbar.component.ts    # Navigation header
│   │   │   └── txb-topbar.component.html  # Template
│   │   ├── card-list/
│   │   │   ├── public-api.ts              # Export
│   │   │   └── txb-card-list.component.ts # Complete list
│   │   └── section-header/
│   │       ├── public-api.ts              # Export
│   │       └── txb-section-header.component.ts # Page sections
│   ├── styles/
│   │   ├── txb-globals.css                # Base design tokens
│   │   └── icons.css                      # Icon utilities
│   ├── tailwind/
│   │   ├── plugins/                       # Custom Tailwind plugins
│   │   │   ├── base.ts                    # Foundation utilities
│   │   │   ├── shell-layout.ts            # App shell layout
│   │   │   ├── card.ts                    # Card components
│   │   │   ├── pills.ts                   # Pill components
│   │   │   └── topbar.ts                  # Topbar components
│   │   └── treXis-plugins.ts              # Plugin aggregator
│   └── directives/                        # Shared directives
└── README.md                              # Component library docs
```

## ️ TXB Namespace Convention

### What is TXB?

**`txb`** = **T**re**x**is **B**rand

- **Purpose**: Namespace isolation for CSS and component selectors
- **Scope**: All UI SDK components, CSS classes, and utilities
- **Benefits**: Prevents conflicts in microfrontend architecture

### Naming Patterns

#### **Angular Components**
```typescript
// Component class names
TxbCardComponent        // TypeScript class
TxbPillComponent        // TypeScript class
TxbAppShellComponent    // TypeScript class

// Component selectors
<txb-card>              // HTML selector
<txb-pill>              // HTML selector
<txb-app-shell>         // HTML selector
```

#### Selectors
```text
Namespace: txb-

Angular selectors:
- <txb-card>
- <txb-pill>
- <txb-app-shell>
```

#### Tailwind Utilities
Use standard Tailwind utilities and theme CSS variables. Avoid defining custom namespace classes.

## Theme Integration

### PrimeNG Preset System

The UI SDK integrates with PrimeNG's `definePreset` API to create theme-aware component styling:

#### **How definePreset Works**

```typescript
// libs/ui-theme-tenant/src/lib/theme.ts
import { definePreset } from '@primeng/themes';

export const tenantPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    primary: {
      // Map our design tokens to PrimeNG's semantic color system
      50: 'var(--ds-brand-50)',
      100: 'var(--ds-brand-100)',
      500: 'var(--ds-brand-500)',  // Primary brand color
      600: 'var(--ds-brand-600)',  // Hover states
      // ...
    },
    colorScheme: {
      light: {
        primary: {
          color: 'var(--ds-brand-500)',           // Button background
          contrastColor: 'var(--ds-text-inverse)', // Button text
          hoverColor: 'var(--ds-brand-600)',      // Button hover
          activeColor: 'var(--ds-brand-700)'      // Button active
        },
        surface: {
          0: 'var(--ds-surface-0)',      // Card backgrounds
          100: 'var(--ds-gray-100)',     // Light backgrounds
          200: 'var(--ds-gray-200)',     // Borders
          // ...
        },
        text: {
          color: 'var(--ds-text-primary)',        // Default text
          mutedColor: 'var(--ds-text-secondary)'  // Muted text
        }
      }
    }
  },
  components: {
    // Override specific component styles
    button: {
      root: { 
        borderRadius: '{border.radius.xl}',     // Use preset tokens
        fontFamily: 'var(--ds-font-family)',   // Use design tokens
        fontSize: '0.875rem',
        fontWeight: '500',
        paddingX: '1.5rem',
        paddingY: '0.75rem'
      },
      background: 'var(--ds-cta-bg)',           // Design token
      hoverBackground: 'var(--ds-cta-bg-hover)',
      color: 'var(--ds-cta-text)'
    },
    card: {
      root: {
        background: 'var(--ds-card-bg)',
        borderColor: 'var(--ds-card-border)',
        borderRadius: '{border.radius.xl}',
        boxShadow: 'var(--ds-card-shadow)'
      }
    },
    inputtext: {
      root: {
        background: 'var(--ds-gray-50)',
        borderColor: 'var(--ds-gray-200)',
        color: 'var(--ds-text-primary)'
      },
      focus: {
        borderColor: '{primary.color}',
        boxShadow: 'var(--ds-focus-ring-shadow)'
      }
    }
  }
});
```

#### **Selective Component Overrides**

You can override only specific components while inheriting the base theme:

```typescript
// Override only buttons and cards, inherit everything else
export const customPreset = definePreset({ preset: 'lara' }, {
  // Keep all semantic colors from 'lara' theme
  // Only override specific components
  components: {
    button: {
      // Custom button styling
      root: { 
        borderRadius: 'var(--ds-radius-lg)',
        fontWeight: '600'
      },
      background: 'var(--ds-brand-500)',
      hoverBackground: 'var(--ds-brand-600)'
    },
    card: {
      // Custom card styling  
      root: {
        borderRadius: 'var(--ds-radius-xl)',
        boxShadow: 'var(--ds-card-shadow)'
      }
    }
    // All other components (inputtext, dialog, table, etc.) 
    // inherit from the base 'lara' preset
  }
});
```

#### **Partial Semantic Overrides**

Override only specific semantic tokens:

```typescript
export const partialPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    // Only override primary colors, keep all other semantic colors
    primary: {
      500: 'var(--ds-brand-500)',
      600: 'var(--ds-brand-600)'
    }
    // secondary, surface, text, etc. inherit from 'lara'
  }
  // No components override - all inherit from 'lara'
});
```

#### **When to Use Selective Overrides**

**Override only components you need to customize:**

```typescript
// Example: Only customize buttons for a specific brand
export const minimalBrandPreset = definePreset({ preset: 'lara' }, {
  components: {
    button: {
      // Only override button styling
      background: 'var(--ds-brand-500)',
      hoverBackground: 'var(--ds-brand-600)',
      root: { borderRadius: 'var(--ds-radius-lg)' }
    }
    // All other components (card, inputtext, dialog, table, etc.)
    // automatically inherit from 'lara' base preset
  }
});
```

**Override semantic tokens for global color changes:**

```typescript
// Example: Change primary color system-wide
export const rebrandPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    primary: {
      // This affects ALL components that use primary colors
      500: 'var(--ds-brand-500)',
      600: 'var(--ds-brand-600)',
      700: 'var(--ds-brand-700)'
    }
    // Keep all other semantic tokens from 'lara'
  }
  // No component overrides needed - semantic changes apply everywhere
});
```

#### **Preset Inheritance Chain**

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           1. BASE PRESET (LARA)                                │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│  │Lara Theme│ │   Button    │ │    Card     │ │   Input     │ │   Dialog    │ │
│  │             │ │   Styles    │ │   Styles    │ │   Styles    │ │   Styles    │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        2. DESIGN TOKENS                                        │
│  --ds-brand-500: #1a365d    --ds-card-bg: #FFFFFF    --ds-text-primary: #111827│
│  --ds-brand-600: #2c5282    --ds-radius-lg: 12px     --ds-accent-500: #4299e1  │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                      3. definePreset OVERRIDE                                  │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│  │Your Theme│ │Override  │ │Override  │ │⬇️ Inherit   │ │⬇️ Inherit   │ │
│  │   Preset    │ │   Button    │ │    Card     │ │   Input     │ │   Dialog    │ │
│  │             │ │             │ │             │ │  (from Lara)│ │  (from Lara)│ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                    4. FINAL PRIMENG COMPONENTS                                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│  │Custom    │ │Custom    │ │Lara      │ │Lara      │ │Lara      │ │
│  │   Button    │ │    Card     │ │   Input     │ │   Dialog    │ │   Toast     │ │
│  │(Tenant brand│ │(Design token│ │ (Default)   │ │ (Default)   │ │ (Default)   │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Legend:**
- **Custom Components**: Overridden with your design tokens
- **Inherited Components**: Use base Lara preset styling  
- **Override**: You provide custom configuration
- **⬇️ Inherit**: Automatically uses base preset configuration

#### **Practical Decision Flow**

```
Need to Style PrimeNG Component?
│
├─ Global Color Change? ────────────► Override Semantic Tokens
│  │                                  │
│  │  semantic: {                     │
│  │    primary: {                    ▼
│  │      500: 'var(--ds-brand-500)'  ALL components get new primary color
│  │    }                             │
│  │  }                               │
│  │                                  │
├─ Specific Component? ──────────────► Override Component Config  
│  │                                  │
│  │  components: {                   │
│  │    button: {                     ▼
│  │      background: 'var(--ds-brand-500)' ONLY button gets custom styling
│  │    }                             │
│  │  }                               │
│  │                                  │
└─ Minor Tweaks? ────────────────────► Inherit from Base Preset
   │                                  │
   │  // No override needed           │
   │  // Inherits from 'lara' preset  ▼
   │                                  Component uses Lara default styling
   │                                  │
   └──────────────────────────────────┴──────► Efficient Theme Configuration
```

#### **CSS Variable Flow**

```css
/* 1. Theme defines design tokens */
:root {
  --ds-brand-500: #1a365d;
  --ds-card-bg: #FFFFFF;
}

/* 2. definePreset maps tokens to PrimeNG variables */
.p-button {
  background: var(--p-button-primary-background);  /* Set by preset */
}

/* 3. Preset configuration sets PrimeNG variables */
/* From definePreset components.button.background: 'var(--ds-brand-500)' */
/* Results in: --p-button-primary-background: var(--ds-brand-500) */

/* 4. Final rendering uses our design token */
/* Button background = #1a365d (Tenant brand color) */
```

#### **Complete System Flow**

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                     THEME PACKAGE (@company/ui-theme-tenant)                   │
│                                                                                 │
│  tenantTheme                                                                 │
│  ├── CSS Variables ────────────► --ds-brand-500: #1a365d                       │
│  │                               --ds-card-bg: #FFFFFF                         │
│  │                               --ds-accent-500: #4299e1                      │
│  │                                                                             │
│  ├── definePreset Config ──────► Base: { preset: 'lara' }                      │
│  │                               Override: { semantic: {...}, components: {...}}│
│  │                                                                             │
│  └── Assets ───────────────────► Font files, Logo SVGs                         │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           PRIMENG PROCESSING                                   │
│                                                                                 │
│   PrimeNG Theme Engine                                                        │
│  ├── 1. Load Base Preset ──────► Lara theme (buttons, cards, inputs, etc.)     │
│  ├── 2. Apply Overrides ───────► Your semantic + component customizations      │
│  ├── 3. Generate CSS Vars ─────► --p-button-primary-background: var(--ds-brand-500)│
│  └── 4. Merge Final Theme ─────► Complete PrimeNG theme with your branding     │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         RUNTIME APPLICATION                                    │
│                                                                                 │
│  Host App: provideBrandTheme(tenantTheme)                                       │
│  ├── CSS Variables Applied ────► :root { --ds-brand-500: #1a365d; }            │
│  ├── PrimeNG Components ───────► <p-button> gets tenant brand background       │
│  └── TXB Components ───────────► <txb-pill> gets same accent colors            │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                      FINAL RENDERED COMPONENTS                                 │
│                                                                                 │
│  PrimeNG Components          TXB Components                               │
│  ├── p-button (Tenant brand)    ├── txb-pill (Tenant accent)                   │
│  ├── p-card (Design tokens)     ├── txb-card (Design tokens)                   │
│  ├── p-input (Lara default)     ├── txb-shell (Surface colors)                 │
│  └── p-dialog (Lara default)    └── txb-topbar (Brand colors)                  │
│                                                                                 │
│  Consistent theming across both PrimeNG and TXB components                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

#### **Practical Example: Adding Toast Component**

```typescript
// Add Toast component to your theme preset
export const extendedPreset = definePreset({ preset: 'lara' }, {
  // Keep existing semantic configuration
  semantic: {
    primary: {
      500: 'var(--ds-brand-500)',
      600: 'var(--ds-brand-600)'
    }
  },
  components: {
    // Keep existing button configuration
    button: {
      background: 'var(--ds-brand-500)',
      hoverBackground: 'var(--ds-brand-600)'
    },
    
    // Add new Toast component styling
    toast: {
      root: {
        background: 'var(--ds-surface-0)',
        borderColor: 'var(--ds-gray-200)',
        borderRadius: 'var(--ds-radius-lg)',
        boxShadow: 'var(--ds-shadow-md)',
        color: 'var(--ds-text-primary)'
      },
      icon: {
        color: 'var(--ds-brand-500)'
      },
      summary: {
        color: 'var(--ds-text-primary)',
        fontWeight: '600'
      },
      detail: {
        color: 'var(--ds-text-secondary)',
        fontSize: '0.875rem'
      }
    }
  }
});
```

#### **Benefits of Selective Overrides**

- **Minimal configuration**: Only override what you need
- ** Inheritance**: Automatically get updates to base preset
- **Performance**: Smaller theme bundles
- **️ Maintainability**: Less code to maintain
- **Consistency**: Base preset ensures consistent styling

#### **Variant System with Theming**

**Real Example: Account Card Component**

```html
<!-- From: libs/ui/ui-sdk/src/molecules/account-card-full/txb-account-card-credit.component.ts -->
<article class="flex w-full items-start" role="region">
  <!-- Left brand rail -->
  <div class="self-stretch w-1 bg-card-rail rounded-l"></div>

  <!-- Card body -->
  <div class="flex flex-col items-end gap-2.5 px-3.5 py-2.5 flex-1 bg-surface-0 rounded-r shadow-sm">
    <div class="flex flex-col items-end gap-1.5 w-full">
      <!-- Header row -->
      <header class="flex items-center justify-between w-full">
        <div class="inline-flex items-center gap-1.5">
          <img *ngIf="showSignal" class="w-[22px] h-[22px]" [src]="themeSignalIconUrl" />
          <div class="flex items-center gap-1">
            <h2 class="text-sm font-medium text-text-primary leading-5">
              {{ cardName }} {{ subtitle }}
            </h2>
          </div>
        </div>

        <p-button
          icon="pi pi-ellipsis-h"
          [rounded]="true"
          [text]="true"
          styleClass="text-accent-500 hover:text-accent-600"
          (onClick)="more.emit()"
        />
      </header>

      <!-- Balance display -->
      <div class="flex items-end justify-between w-full">
        <div class="inline-flex flex-col items-end gap-0.5">
          <div class="text-lg font-medium text-text-primary">
            {{ currentBalance }}
          </div>
          <div class="text-xs text-text-secondary leading-4">
            {{ currentBalanceLabel }}
          </div>
        </div>
      </div>
    </div>
  </div>
</article>
```

**Multi-tenant theming:**
```css
/* Tenant A (Trexis Blue) - from ui-theme-trexis */
:root {
  --ds-brand-500: #1a365d;
  --ds-accent-500: #009FB7;    /* Teal accent */
  --ds-surface-0: #FFFFFF;
  --ds-text-primary: #0A2E3C;
  --ds-card-rail-color: #009FB7;
}

/* Tenant B (ZiFi Purple) - from ui-theme-zifi */
:root {
  --ds-brand-500: #131335;
  --ds-accent-500: #666799;    /* Purple accent */
  --ds-surface-0: #FFFFFF;
  --ds-text-primary: #131335;
  --ds-card-rail-color: #666799;
}

/* Same HTML/Tailwind classes, different colors per tenant! */
/* bg-card-rail → var(--ds-card-rail-color) → #009FB7 (Trexis) or #666799 (ZiFi) */
/* text-text-primary → var(--ds-text-primary) → #0A2E3C (Trexis) or #131335 (ZiFi) */
```

#### **PrimeNG + TXB Integration Overview**

```
                         THEME INTEGRATION ARCHITECTURE
                                     
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           DESIGN TOKENS LAYER                                  │
│  --ds-brand-500: #131335  │  --ds-card-bg: #FFFFFF  │  --ds-accent-500: #666799 │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                  ┌─────────────────────┼─────────────────────┐
                  ▼                     ▼                     ▼
┌─────────────────────────────┐ ┌─────────────────────────────┐ ┌─────────────────┐
│      PRIMENG PRESET         │ │     TAILWIND CONFIG         │ │   COMPONENTS    │
│                             │ │                             │ │                 │
│ definePreset('lara', {      │ │ theme: {                    │ │ <p-button>      │
│   components: {             │ │   extend: {                 │ │                 │
│     button: {               │ │     colors: {               │ │ Styled via      │
│       background:           │ │       'ds-brand-500':       │ │ PrimeNG preset  │
│       'var(--ds-brand-500)' │ │       'var(--ds-brand-500)' │ │ & Tailwind      │
│     }                       │ │     }                       │ │ utilities       │
│   }                         │ │   }                         │ │                 │
│ })                          │ │ }                           │ │                 │
│                             │ │                             │ │                 │
│ Sets PrimeNG CSS variables  │ │ Extends Tailwind theme      │ │                 │
└─────────────────────────────┘ └─────────────────────────────┘ └─────────────────┘
                  │                     │                     │
                  └─────────────────────┼─────────────────────┘
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        FINAL RENDERED COMPONENTS                               │
│                                                                                 │
│  PrimeNG Components              Custom Components                           │
│  ├── <p-button> (Tenant brand)      ├── <txb-pill> (Tailwind + CSS vars)       │
│  ├── <p-card> (Design tokens)       ├── <txb-card> (Tailwind + CSS vars)       │
│  ├── <p-input> (Lara default)       ├── <txb-app-shell> (Tailwind + CSS vars)  │
│  └── <p-dialog> (Lara default)      └── <txb-topbar> (Tailwind + CSS vars)     │
│                                                                                 │
│  All use --ds-* CSS variables with Tailwind utilities for consistent theming│
└─────────────────────────────────────────────────────────────────────────────────┘
```

### CSS Variable System

All styling uses CSS custom properties with `--ds-*` naming:

```css
/* Design system tokens */
--ds-brand-500          /* Primary brand color */
--ds-accent-500         /* Accent color for interactive elements */
--ds-surface-0          /* Primary surface (usually white) */
--ds-text-primary       /* Primary text color */
--ds-card-bg            /* Card background */
--ds-card-shadow        /* Card shadow */
```

### Theme Definition

```typescript
// libs/ui/ui-theme-zifi/src/lib/theme.ts
export const tenantTheme: BrandThemeConfig = {
  cssVars: {
    '--ds-brand-500': '#1a365d',     // Tenant primary
    '--ds-accent-500': '#4299e1',    // Tenant accent
    '--ds-surface-0': '#FFFFFF',     // White surface
    '--ds-card-bg': '#FFFFFF',       // Card background
    '--ds-card-border': '#E2E8F0',   // Card border
    '--ds-card-shadow': '0 1px 2px rgba(26,54,93,0.06)', // Card shadow
    '--ds-logo-header': dataUrl(TENANT_HEADER_SVG), // Logo
  },
  preset: tenantPreset,  // PrimeNG theming
  // ...
};
```

### Theme Application

```typescript
// Host application
import { provideBrandTheme } from '@treXis/theme-system-config';
import { tenantTheme } from '@company/ui-theme-tenant';

export const appConfig = {
  providers: [
    ...provideBrandTheme(tenantTheme)  // Applies all theme variables
  ]
};
```

## PrimeNG Integration

### Wrapping Strategy

The UI SDK wraps PrimeNG components to provide consistent `txb-` naming and theme integration:

#### **Core Wrapping Pattern**

```typescript
// 1. Wrap PrimeNG component with txb- selector
// 2. Map design tokens to PrimeNG CSS variables
// 3. Prefer Tailwind utilities; optional txb- helper classes
// 4. Expose simplified API

@Component({
  selector: 'txb-input',              // Our namespace
  standalone: true,
  imports: [InputTextModule],
  template: `
    <input 
      pInputText
      [value]="value"
      [disabled]="disabled"
      [placeholder]="placeholder"
      (input)="valueChange.emit($event.target.value)">
  `
  // NO styles here - generated by Tailwind plugin
})
export class TxbInputComponent {
  @Input() value: string = '';
  @Input() placeholder: string = '';
  @Input() disabled: boolean = false;
  @Input() variant: string = '';
  @Output() valueChange = new EventEmitter<string>();
}
```

#### **Corresponding Tailwind Plugin**

```typescript
// tailwind/plugins/input.ts
import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    ':root': {
      /* Map design tokens to PrimeNG variables */
      '--p-inputtext-background': 'var(--ds-surface-0)',
      '--p-inputtext-border-color': 'var(--ds-gray-300)',
      '--p-inputtext-color': 'var(--ds-text-primary)',
      '--p-inputtext-focus-border-color': 'var(--ds-brand-500)',
      '--p-inputtext-focus-shadow': 'var(--ds-focus-ring-shadow)'
    }
  });
});
```

#### **Real Implementation: TxbTopbarComponent**

```typescript
// organisms/topbar/txb-topbar.component.ts
import { BadgeModule } from 'primeng/badge';
import { StyleClassModule } from 'primeng/styleclass';

@Component({
  selector: 'txb-topbar',
  standalone: true,
  imports: [CommonModule, BadgeModule, StyleClassModule, BrandLogoComponent],
  templateUrl: './txb-topbar.component.html'
})
export class TxbTopbarComponent {
  // Uses PrimeNG Badge and StyleClass modules
  // But wraps them with txb- conventions
}
```

```html
<!-- txb-topbar.component.html -->
<div class="txb-topbar txb-topbar-brand">
  <div class="flex items-center gap-4">
    <txb-brand-logo variant="header"></txb-brand-logo>
  </div>
  
  <!-- PrimeNG Badge wrapped with txb- styling -->
  <a *ngFor="let item of navItems" class="txb-nav-item">
    <i [class]="'pi ' + item.icon"></i>
    <span>{{ item.label }}</span>
    <!-- PrimeNG badge with txb- styling -->
    <p-badge *ngIf="item.badge" 
             [value]="item.badge" 
             severity="info" 
             class="txb-badge">
    </p-badge>
  </a>
</div>
```

#### **CSS Variable Mapping**

```css
/* Theme sets design tokens */
:root {
  --ds-brand-500: #131335;
  --ds-accent-500: #666799;
  --ds-surface-0: #FFFFFF;
}

/* PrimeNG preset maps design tokens to PrimeNG variables */
:root {
  --p-button-primary-background: var(--ds-brand-500);
  --p-button-primary-hover-background: var(--ds-brand-600);
  --p-card-background: var(--ds-surface-0);
  --p-card-border-color: var(--ds-gray-200);
  --p-badge-info-background: var(--ds-accent-500);
  --p-badge-info-color: var(--ds-text-inverse);
}
```

##  Component Implementation

### Atoms (Basic Building Blocks)

#### TxbPillComponent
```typescript
// atoms/pill/txb-pill.component.ts
@Component({
  selector: 'txb-pill',
  standalone: true,
  template: `
    <button 
      type="button"
      class="appearance-none border rounded-full px-3 py-1 text-sm font-medium cursor-pointer transition-all duration-150"
      [class.bg-surface-0]="!active"
      [class.border-gray-400]="!active"
      [class.text-text-primary]="!active"
      [class.hover:bg-gray-50]="!active"
      [class.hover:border-gray-300]="!active"
      [class.bg-accent-50]="active"
      [class.border-accent-500]="active"
      [class.text-accent-600]="active"
      (click)="onToggle()">
      <ng-content></ng-content>
    </button>
  `
})
export class TxbPillComponent {
  @Input() active: boolean = false;
  @Output() toggled = new EventEmitter<void>();
}
```

**Key Points:**
- `bg-surface-0` maps to `var(--ds-surface-0)` via Tailwind config
- `text-text-primary` maps to `var(--ds-text-primary)`
- `border-gray-400` maps to `var(--ds-gray-400)`
- All theme variables come from `ui-theme-trexis` or `ui-theme-zifi`

### Molecules (Small Combinations)

#### TxbCardComponent
```typescript
// molecules/card/txb-card.component.ts
@Component({
  selector: 'txb-card',
  standalone: true,
  template: `
    <div class="bg-surface-0 border border-gray-200 rounded-lg shadow-sm text-text-primary overflow-hidden"
         [class.shadow-md]="elevated"
         [class.hover:shadow-md]="hoverable"
         [class.hover:-translate-y-px]="hoverable"
         [class.transition-all]="hoverable"
         [class.duration-150]="hoverable">
      <ng-content></ng-content>
    </div>
  `
})
export class TxbCardComponent {
  @Input() elevated: boolean = false;
  @Input() hoverable: boolean = false;
}
```

**Usage with Tailwind utilities:**
```html
<!-- Card with header, body, footer -->
<txb-card>
  <div class="p-4 pb-2 border-b border-gray-200">
    Header content
  </div>
  <div class="p-4">
    Body content
  </div>
  <div class="pt-2 px-4 pb-4 border-t border-gray-200">
    Footer content
  </div>
</txb-card>

<!-- Elevated card with hover -->
<txb-card [elevated]="true" [hoverable]="true">
  Content
</txb-card>
```

### Organisms (Complex Compositions)

#### TxbAppShellComponent
```typescript
// organisms/app-shell/txb-app-shell.component.ts
@Component({
  selector: 'txb-app-shell',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="txb-shell">
      <header class="txb-shell-header">
        <ng-content select="[txbShellHeader]"></ng-content>
      </header>
      <div class="txb-shell-body">
        <aside class="txb-shell-sidebar">
          <ng-content select="[txbShellSidebar]"></ng-content>
        </aside>
        <main class="txb-shell-main">
          <div class="txb-shell-container">
            <ng-content select="[txbShellMain]"></ng-content>
          </div>
        </main>
      </div>
    </div>
  `
})
export class TxbAppShellComponent {}
```

## Styling Approach

### Use Tailwind Utilities with Theme Extensions

Components use **pure Tailwind utility classes** that are extended in `tailwind.config.ts` to map to CSS variables from the theme system:

```typescript
// CORRECT - Tailwind utilities that map to theme CSS variables
@Component({
  selector: 'txb-card',
  template: `
    <div class="bg-surface-0 border border-gray-200 rounded-lg shadow-sm text-text-primary">
      <ng-content></ng-content>
    </div>
  `
})
export class TxbCardComponent {}
```

**Conditional classes with Angular class binding:**
```typescript
@Component({
  selector: 'txb-pill',
  template: `
    <button 
      class="border rounded-full px-3 py-1 text-sm font-medium"
      [class.bg-surface-0]="!active"
      [class.border-gray-400]="!active"
      [class.text-text-primary]="!active"
      [class.bg-accent-50]="active"
      [class.border-accent-500]="active"
      [class.text-accent-600]="active">
      <ng-content></ng-content>
    </button>
  `
})
export class TxbPillComponent {
  @Input() active = false;
}
```

### Tailwind Configuration

Extend Tailwind's theme to map semantic color names to CSS variables:

```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        brand: mapScale(shades, 'ds-brand'),    // brand-500 → var(--ds-brand-500)
        gray: mapScale(shades, 'ds-gray'),      // gray-200 → var(--ds-gray-200)
        accent: {
          50: 'var(--ds-accent-50)',
          500: 'var(--ds-accent-500)',          // accent-500 → var(--ds-accent-500)
          600: 'var(--ds-accent-600)',
        },
        surface: {
          0: 'var(--ds-surface-0)',             // surface-0 → var(--ds-surface-0)
          50: 'var(--ds-app-background)',
          200: 'var(--ds-gray-200)',
        },
        text: {
          primary: 'var(--ds-text-primary)',     // text-text-primary → var(--ds-text-primary)
          secondary: 'var(--ds-text-secondary)',
          inverse: 'var(--ds-text-inverse)',
        },
        'card-rail': 'var(--ds-card-rail-color, var(--ds-accent-500))',
      }
    }
  }
}
```

**Result:** Use semantic Tailwind classes like `bg-surface-0`, `text-text-primary`, `border-gray-200` instead of arbitrary values like `bg-[var(--ds-surface-0)]`.

## Import Patterns

### Main Entry Point (Recommended)

```typescript
// Import from main entry point
import { 
  TxbAppShellComponent,
  TxbTopbarComponent,
  TxbCardComponent,
  TxbPillComponent,
  StylesInjectorComponent
} from '@treXis/ui-sdk';
```

### Atomic Entry Points (Tree Shaking)

```typescript
// Import from specific atomic paths
import { TxbPillComponent } from '@trexis/ui-sdk-atoms/pill';
import { TxbIconButtonComponent } from '@trexis/ui-sdk-atoms/icon-button';
import { TxbBrandLogoComponent } from '@trexis/ui-sdk-atoms/brand-logo';

import { TxbCardComponent } from '@trexis/ui-sdk-molecules/card';
import { TxbCardListItemComponent } from '@trexis/ui-sdk-molecules/card-list-item';

import { TxbAppShellComponent } from '@trexis/ui-sdk-organisms/app-shell';
import { TxbTopbarComponent } from '@trexis/ui-sdk-organisms/topbar';
import { TxbCardListComponent } from '@trexis/ui-sdk-organisms/card-list';
import { TxbSectionHeaderComponent } from '@trexis/ui-sdk-organisms/section-header';
```

## Implementation Examples

### Host Application Setup

```typescript
// apps/small-business-banking/src/app/app.component.ts
import { StylesInjectorComponent } from '@treXis/ui-sdk';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, StylesInjectorComponent],
  template: `
    <treXis-ui-sdk-styles />  <!-- Global CSS injection -->
    <router-outlet />
  `
})
export class AppComponent {}
```

### Shell Layout Implementation

```typescript
// apps/small-business-banking/src/app/shell/shell.component.ts
import { TxbAppShellComponent } from '@treXis/ui-sdk';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [TxbAppShellComponent, RouterOutlet],
  template: `
    <txb-app-shell>
      <!-- Header slot -->
      <ng-container txbShellHeader>
        <ng-container [ngComponentOutlet]="Header()"></ng-container>
      </ng-container>

      <!-- Sidebar slot -->
      <ng-container txbShellSidebar>
        <ng-container [ngComponentOutlet]="Sidebar()"></ng-container>
      </ng-container>

      <!-- Main content slot -->
      <div txbShellMain>
        <router-outlet></router-outlet>
      </div>
    </txb-app-shell>
  `
})
export class ShellComponent {
  // MFE loading logic...
}
```

### MFE Header Implementation

```typescript
// apps/ui-header/src/app/header.component.ts
import { TxbTopbarComponent, TxbBrandLogoComponent } from '@treXis/ui-sdk';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TxbTopbarComponent, TxbBrandLogoComponent],
  template: `
    <txb-topbar 
      [brandName]="brandName"
      variant="brand"
      [navItems]="navItems"
      (navSelected)="onNavigation($event)">
      
      <!-- Additional actions -->
      <button class="txb-icon-btn">
        <i class="pi pi-bell"></i>
      </button>
    </txb-topbar>
  `
})
export class HeaderComponent {
  brandName = 'Business Banking';
  navItems = [
    { label: 'Dashboard', icon: 'pi-th-large', to: '/dashboard' },
    { label: 'Accounts', icon: 'pi-wallet', to: '/accounts' }
  ];
}
```

### Business UI Implementation

```typescript
// libs/business/accounts-transactions-ui/src/lib/widget.component.ts
import { 
  TxbSectionHeaderComponent,
  TxbCardComponent,
  TxbCardListComponent,
  TxbPillComponent
} from '@treXis/ui-sdk';

@Component({
  selector: 'accounts-transactions-widget',
  standalone: true,
  imports: [
    TxbSectionHeaderComponent,
    TxbCardComponent,
    TxbCardListComponent,
    TxbPillComponent
  ],
  template: `
    <!-- Section header with filters -->
    <txb-section-header title="Accounts">
      <div class="txb-pill-group">
        <txb-pill [active]="filter === 'all'" (toggled)="setFilter('all')">All</txb-pill>
        <txb-pill [active]="filter === 'checking'" (toggled)="setFilter('checking')">Checking</txb-pill>
        <txb-pill [active]="filter === 'savings'" (toggled)="setFilter('savings')">Savings</txb-pill>
      </div>
    </txb-section-header>

    <!-- Hero card with totals -->
    <txb-card [hoverable]="true" class="mb-4">
      <div class="p-4">
        <div class="flex items-start justify-between">
          <div>
            <div class="text-xs font-semibold text-[var(--ds-text-secondary)] tracking-wide">
              BANK ACCOUNTS ({{ accounts().length }})
            </div>
            <div class="text-3xl font-bold text-[var(--ds-text-primary)] mt-1">
              {{ total() | currency }}
            </div>
            <div class="text-sm text-[var(--ds-text-secondary)] mt-1">
              Available Balance
            </div>
          </div>
          <!-- Sparkline visualization -->
          <div class="w-32 h-16">
            <svg viewBox="0 0 300 60" class="w-full h-full">
              <path [attr.d]="sparkPath()" 
                    class="fill-none stroke-[var(--ds-brand-500)] stroke-2" />
            </svg>
          </div>
        </div>
      </div>
    </txb-card>

    <!-- Account list -->
    <txb-card-list [items]="accountItems()"></txb-card-list>
  `,
  styleUrls: ['./widget.styles.css']
})
export class AccountsTransactionsWidgetComponent {
  // Component logic...
}
```

## CSS Implementation

### Base Tokens (txb-globals.css)

```css
/* Fallback design tokens */
:root {
  --ds-brand-500: #0A2E3C;
  --ds-text-primary: #0A2E3C;
  --ds-text-secondary: #6B7280;
  --ds-text-inverse: #ffffff;
  --ds-surface-0: #ffffff;
  --ds-surface-50: #F5F5F5;
  --ds-border-subtle: #E5E7EB;
  --ds-font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --ds-radius-sm: 8px;
  --ds-radius-md: 12px;
  --ds-radius-lg: 16px;
  --ds-shadow-sm: 0 1px 2px rgba(0,0,0,.05);
  --ds-shadow-md: 0 4px 10px rgba(0,0,0,.08);
}
```

### Component Styles

Components use **semantic Tailwind utility classes** (extended in `tailwind.config.ts`):

```html
<!-- Card with semantic Tailwind utilities -->
<div class="bg-surface-0 border border-gray-200 rounded-lg shadow-sm text-text-primary">
  Card content
</div>

<!-- Pill with semantic Tailwind utilities -->
<button class="appearance-none bg-surface-0 border border-gray-400 
               rounded-full text-text-primary font-medium text-sm px-3.5 py-2">
  Pill
</button>

<!-- Active pill state -->
<button class="appearance-none bg-accent-50 border border-accent-500 
               rounded-full text-accent-600 font-medium text-sm px-3.5 py-2">
  Active Pill
</button>
```

**How it works:**
- Tailwind config extends theme with semantic colors: `surface`, `text`, `accent`, `brand`, `gray`
- Each maps to a CSS variable: `bg-surface-0` → `var(--ds-surface-0)`
- CSS variables are defined in theme packages (`ui-theme-trexis`, `ui-theme-zifi`)
- Change theme = change all colors automatically

## Build Process

### CSS Generation

Tailwind processes utilities at build time:

```bash
# Build UI SDK library
nx build ui-sdk

# Tailwind processes component templates and generates CSS
# Output includes all used utilities and CSS variables
```

### Component Building

```bash
# Build Angular package with all atomic components
nx build ui-sdk

# Output: dist/libs/ui/ui-sdk with all entry points
```

### Host Application Build

```bash
# Build host application with UI SDK integration
nx build small-business-banking

# Includes: UI SDK styles, theme integration, MFE loading
```

## Usage Verification

### Check Generated CSS

```bash
# Verify design system CSS variables are defined
grep "\\-\\-ds-" libs/ui/ui-sdk/src/styles/txb-globals.css

# Should show:
# --ds-brand-500: ...
# --ds-surface-0: ...
# --ds-text-primary: ...
```

### Check Component Exports

```typescript
// Verify components are exported
import { 
  TxbCardComponent,
  TxbPillComponent,
  TxbAppShellComponent 
} from '@treXis/ui-sdk';

console.log('Components loaded:', {
  TxbCardComponent,
  TxbPillComponent, 
  TxbAppShellComponent
});
```

### Check Theme Variables

```javascript
// Verify theme variables are applied
const root = document.documentElement;
console.log('Brand color:', getComputedStyle(root).getPropertyValue('--ds-brand-500'));
console.log('Accent color:', getComputedStyle(root).getPropertyValue('--ds-accent-500'));
```

## Best Practices

### 1. Always Use txb- Prefix for Component Selectors

```html
<!-- Correct - Component selectors -->
<txb-card>...</txb-card>
<txb-pill>...</txb-pill>
<txb-app-shell>...</txb-app-shell>

<!-- Incorrect - Missing prefix -->
<card>...</card>
<pill>...</pill>
```

### 2. Use Semantic Tailwind Utilities

```html
<!-- Correct - Semantic Tailwind utilities (extended in tailwind.config.ts) -->
<div class="bg-surface-0 text-text-primary border border-gray-200">
  Content
</div>

<!-- Avoid - Hardcoded color values -->
<div class="bg-white text-black border border-slate-200">
  Content
</div>

<!-- Avoid - Arbitrary CSS variable values -->
<div class="bg-[var(--ds-surface-0)] text-[var(--ds-text-primary)]">
  Content
</div>
```

**Why?** Tailwind config maps semantic names to CSS variables:
- `bg-surface-0` → `var(--ds-surface-0)` (from Tailwind config)
- `text-text-primary` → `var(--ds-text-primary)` (from Tailwind config)
- Theme packages define the actual values

### 3. Use Angular Class Binding for Conditional Styles

```html
<!-- Correct - Angular [class.x] binding with semantic Tailwind -->
<button 
  class="border rounded-full px-3 py-1"
  [class.bg-accent-500]="active"
  [class.bg-surface-0]="!active"
  [class.border-accent-500]="active"
  [class.border-gray-400]="!active">
  Content
</button>

<!-- Avoid - String concatenation -->
<button [class]="'border rounded-full ' + (active ? 'bg-accent-500' : 'bg-surface-0')">
  Content
</button>
```

### 4. Maintain Atomic Hierarchy

```typescript
/* Correct composition */
// Organisms can use molecules and atoms
import { TxbCardComponent } from '@trexis/ui-sdk-molecules/card';

// Molecules can use atoms
import { TxbPillComponent } from '@trexis/ui-sdk-atoms/pill';

/* Incorrect reverse dependency */
// Atoms should NOT depend on molecules or organisms
```

## Related Documentation

- **[UI SDK README](../../libs/ui/ui-sdk/README.md)** - Quick start and overview
- **[Architecture Guide](../../libs/ui/ui-sdk/docs/ARCHITECTURE.md)** - System design details
- **[Token System](../../libs/ui/ui-sdk/docs/TOKEN-SYSTEM.md)** - CSS variable reference
- **[Component Guide](../../libs/ui/ui-sdk/docs/COMPONENT-GUIDE.md)** - Usage examples
- **[Atomic Design](../../libs/ui/ui-sdk/docs/ATOMIC-DESIGN.md)** - Component hierarchy
