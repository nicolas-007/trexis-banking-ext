# Theming & UI SDK Architecture

This document explains the complete theming system, theme-driven UI SDK, and brand switching architecture implemented in the treXis Web App SDK.

## Complete System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    Complete Theme System                        │
├─────────────────────────────────────────────────────────────────┤
│  Host App (small-business-banking)                             │
│  ├── provideBrandTheme(treXisTheme)                            │
│  │   ├── CSS Variables      # --ds-brand-500, --ds-logo-header │
│  │   ├── PrimeNG Preset     # Component theming               │
│  │   ├── Font Injection     # Self-hosted Montserrat          │
│  │   └── Logo Variables     # Data-URI SVGs                   │
│  ├── <treXis-ui-sdk-styles />  # Global CSS + PrimeIcons│
│  └── Shell (loads themed MFEs)                                │
│                                                                 │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐   │
│  │   ui-header     │ │   ui-sidebar    │ │ accounts-trans  │   │
│  │   (MFE)         │ │   (MFE)         │ │ actions (MFE)   │   │
│  │                 │ │                 │ │                 │   │
│  │ <treXis-brand-  │ │ Uses tiered UI SDK │ │ Uses tiered UI SDK │   │
│  │  logo>          │ │ components      │ │ components +    │   │
│  │ Theme-driven    │ │ CSS variables   │ │ pure composition│   │
│  │ logo switching  │ │ only            │ │ + minimal CSS   │   │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## Core Architecture Components

### 1. Complete Theme Packages (`@treXis/ui-theme-*`)

Brand-specific packages that define comprehensive theming configuration:

```typescript
// libs/ui-theme-treXis/src/lib/theme.ts
import { definePreset } from '@primeng/themes';
import { BrandThemeConfig, BrandFontFace } from '@treXis/theme-system-config';

// Theme-driven logo (data-URI SVG)
const TREXIS_HEADER_SVG = `
<svg width="30" height="30" viewBox="0 0 30 30" fill="none">
  <rect width="30" height="0.664697" fill="white"/>
  <path d="M20.0297 26.8538H25.1035L17.4927 15.0111..." fill="#009FB7"/>
</svg>`.trim();

function dataUrl(svg: string): string {
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
}

export const treXisCssVars: Record<string, string> = {
  // Brand identity
  '--ds-brand-500': '#0A2E3C',     // Primary brand color
  '--ds-accent-500': '#009FB7',    // Accent/highlight color
  '--ds-brand-700': '#0A2E3C',     // Darker brand variant
  
  // Typography system
  '--ds-font-family': 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  '--ds-font-h1-size': '32px',
  '--ds-font-h1-weight': '700',
  '--ds-font-h2-size': '24px',
  '--ds-font-h2-weight': '700',
  '--ds-font-body-size': '16px',
  '--ds-font-body-weight': '400',
  
  // Logo assets + dimensions
  '--ds-logo-header': dataUrl(TREXIS_HEADER_SVG),
  '--ds-logo-header-w': '120px',
  '--ds-logo-header-h': '28px',
  '--ds-logo-header-dark': dataUrl(TREXIS_HEADER_SVG),  // Dark mode variant
  '--ds-logo-mark': dataUrl(TREXIS_HEADER_SVG),         // Compact version
  '--ds-logo-mark-w': '24px',
  '--ds-logo-mark-h': '24px',
  
  // Semantic colors
  '--ds-text-primary': '#111827',    // Primary text
  '--ds-text-secondary': '#6B7280',  // Secondary text
  '--ds-text-inverse': '#FFFFFF',    // Inverse text (on dark backgrounds)
  '--ds-text-muted': '#8A8A8A',      // Muted text
  
  // Surface colors
  '--ds-surface-0': '#FFFFFF',       // Primary surface
  '--ds-bg-primary': '#F5F5F5',      // Primary background
  '--ds-bg-secondary': '#FFFFFF',    // Secondary background
  '--ds-app-background': '#F5F5F5',  // App shell background
  
  // Component tokens
  '--ds-cta-bg': '#0A2E3C',          // Call-to-action background
  '--ds-cta-bg-hover': '#082733',    // CTA hover state
  '--ds-cta-text': '#FFFFFF',        // CTA text color
  '--ds-cta-border': '#0A2E3C',      // CTA border
  
  '--ds-card-bg': '#FFFFFF',         // Card background
  '--ds-card-border': '#E5E7EB',     // Card border
  '--ds-card-shadow': '0 1px 2px rgba(0,0,0,0.06)', // Card shadow
  
  '--ds-border-subtle': '#EFEFEF',   // Subtle borders
  '--ds-focus-ring-shadow': '0 0 0 2px rgba(10,46,60,0.2)', // Focus ring
  
  // Status colors
  '--ds-info-50': '#EFF6FF',
  '--ds-info-600': '#1C5CFD',
  '--ds-warning-50': '#FFF7ED',
  '--ds-warning-600': '#F18609',
  '--ds-error-50': '#FEF2F2',
  '--ds-error-600': '#D11F13',
  '--ds-success-50': '#ECFDF5',
  '--ds-success-600': '#0A8A38',
};

export const treXisPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    primary: {
      50:'var(--ds-brand-50)',100:'var(--ds-brand-100)',200:'var(--ds-brand-200)',
      300:'var(--ds-brand-300)',400:'var(--ds-brand-400)',500:'var(--ds-brand-500)',
      600:'var(--ds-brand-600)',700:'var(--ds-brand-700)',800:'var(--ds-brand-800)',
      900:'var(--ds-brand-900)',950:'var(--ds-brand-950)'
    },
    colorScheme: {
      light: {
        primary: {
          color:'var(--ds-brand-500)', contrastColor:'var(--ds-text-inverse)',
          hoverColor:'var(--ds-brand-600)', activeColor:'var(--ds-brand-700)'
        },
        highlight: {
          background:'var(--ds-brand-50)', focusBackground:'var(--ds-brand-100)',
          color:'var(--ds-brand-800)', focusColor:'var(--ds-brand-900)'
        },
        surface: {
          0:'var(--ds-surface-0)', 50:'var(--ds-gray-50)', 100:'var(--ds-gray-100)',
          200:'var(--ds-gray-200)', 300:'var(--ds-gray-300)', 400:'var(--ds-gray-400)',
          500:'var(--ds-gray-500)', 600:'var(--ds-gray-600)', 700:'var(--ds-gray-700)',
          800:'var(--ds-gray-800)', 900:'var(--ds-gray-900)'
        },
        text: {
          color:'var(--ds-text-primary)', hoverColor:'var(--ds-text-primary)',
          mutedColor:'var(--ds-text-secondary)', hoverMutedColor:'var(--ds-text-primary)'
        }
      }
    }
  },
  components: {
    button: {
      root: { 
        borderRadius:'{border.radius.xl}', 
        fontFamily:'var(--ds-font-family)', 
        fontSize:'0.875rem', 
        fontWeight:'500', 
        letterSpacing:'-0.01em', 
        paddingX:'1.5rem', 
        paddingY:'0.75rem', 
        gap:'0.5rem' 
      },
      background:'var(--ds-cta-bg)', 
      hoverBackground:'var(--ds-cta-bg-hover)', 
      activeBackground:'var(--ds-cta-bg-hover)',
      color:'var(--ds-cta-text)', 
      borderColor:'var(--ds-cta-border)', 
      hoverBorderColor:'var(--ds-cta-bg-hover)',
      outlined:{ borderColor:'var(--ds-gray-200)' }
    },
    card: {
      root:{ 
        background:'var(--ds-card-bg)', 
        borderColor:'var(--ds-card-border)', 
        borderRadius:'{border.radius.xl}', 
        boxShadow:'var(--ds-card-shadow)', 
        color:'var(--ds-text-primary)' 
      },
      body:{ padding:'1.5rem' }, 
      title:{ fontSize:'1.125rem', fontWeight:'600', marginBottom:'0.5rem' },
      subtitle:{ color:'var(--ds-text-secondary)', fontSize:'0.875rem', marginBottom:'1rem' }
    },
    toolbar: {
      root: {
        background: '{primary.600}',
        color: '{primary.contrast.color}',
        borderRadius: '0',
        padding: '.5rem 1rem',
        borderColor: 'transparent'
      }
    }
  }
});

export const treXisFontFaces: BrandFontFace[] = [
  {
    family: 'Montserrat',
    weight: '100 900',
    style: 'normal',
    display: 'swap',
    src: [{ url: '/assets/treXis/fonts/Montserrat-VariableFont_wght.ttf', format: 'woff2-variations' }],
    preload: true,
    crossOrigin: 'anonymous'
  },
  {
    family: 'Montserrat',
    weight: '100 900',
    style: 'italic',
    display: 'swap',
    src: [{ url: '/assets/treXis/fonts/Montserrat-Italic-VariableFont_wght.ttf', format: 'woff2-variations' }],
    preload: false,
    crossOrigin: 'anonymous'
  }
];

export const treXisTheme: BrandThemeConfig = {
  preset: treXisPreset,
  cssVars: treXisCssVars,
  fontFaces: treXisFontFaces,
  options: {
    darkModeSelector: '.app-dark',
    cssLayer: { name: 'primeng', order: 'tailwind-base, primeng, tailwind-utilities' }
  },
  ripple: true,
  inputStyle: 'outlined'
};
```

### 2. Enhanced Theme System Config (`@treXis/theme-system-config`)

Central theming infrastructure with complete theme application:

```typescript
// libs/ui/theme-system-config/src/lib/provide-brand-theme.ts
export function provideBrandTheme(config: BrandThemeConfig): (Provider | any)[] {
  const { preset, cssVars, fontFaces, options, ripple, inputStyle } = config;
  
  return [
    {
      provide: APP_INITIALIZER,
      multi: true,
      deps: [ThemeService],
      useFactory: (svc: ThemeService) => () => {
        svc.apply(config);  // Apply complete theme configuration
      }
    },
    providePrimeNG({
      theme: { preset, options },
      ripple: ripple ?? true,
      inputStyle: inputStyle ?? 'outlined'
    })
  ];
}
```

```typescript
// libs/ui/theme-system-config/src/lib/theme.service.ts
@Injectable({ providedIn: 'root' })
export class ThemeService {
  constructor(
    @Inject(DOCUMENT) private doc: Document,
    private prime: PrimeNGConfig
  ) {}

  apply(config: BrandThemeConfig) {
    const root = this.doc.documentElement;
    
    // Apply CSS variables to :root
    Object.entries(config.cssVars).forEach(([k, v]) => 
      root.style.setProperty(k, v)
    );
    
    // Apply PrimeNG preset
    (this.prime as any).theme?.set?.({ 
      preset: config.preset, 
      options: config.options ?? {} 
    });
    
    // Inject self-hosted fonts with preloading
    this.injectFontFaces(config.fontFaces ?? []);
  }

  private injectFontFaces(faces: BrandFontFace[]) {
    // Remove existing font styles
    const existingStyle = this.doc.getElementById('ds-fonts');
    if (existingStyle) existingStyle.remove();

    // Generate @font-face CSS
    const fontCss = faces.map(face => `
      @font-face {
        font-family: "${face.family}";
        font-weight: ${face.weight};
        font-style: ${face.style};
        font-display: ${face.display};
        src: ${face.src.map(s => `url("${s.url}") format("${s.format}")`).join(', ')};
        ${face.crossOrigin ? `font-cross-origin: ${face.crossOrigin};` : ''}
      }
    `).join('\n');

    // Inject font CSS
    const styleEl = this.doc.createElement('style');
    styleEl.id = 'ds-fonts';
    styleEl.textContent = fontCss;
    this.doc.head.appendChild(styleEl);

    // Preload critical fonts
    faces.filter(f => f.preload).forEach(face => {
      face.src.forEach(src => {
        const link = this.doc.createElement('link');
        link.rel = 'preload';
        link.as = 'font';
        link.type = `font/${src.format}`;
        link.href = src.url;
        if (face.crossOrigin) link.crossOrigin = face.crossOrigin;
        this.doc.head.appendChild(link);
      });
    });
  }
}
```

### 3. Complete UI SDK (`@treXis/ui-sdk`)

Tiered component library with global CSS foundation:

```typescript
// libs/ui/ui-sdk/src/lib/styles-injector.component.ts
@Component({
  selector: 'treXis-ui-sdk-styles',
  standalone: true,
  template: '',
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../styles/ds-globals.css']  // Global CSS + PrimeIcons
})
export class DesignSystemStylesComponent {}
```

```css
/* libs/ui/ui-sdk/src/styles/ds-globals.css */

/* Import PrimeIcons for complete icon support */
@import '../../node_modules/primeicons/primeicons.css';

/* Fallback tokens (overridden by theme providers) */
:root {
    --ds-brand-500: #0A2E3C;
    --ds-accent-500: #009FB7;
    --ds-font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    --ds-text-primary: #0A2E3C;
    --ds-text-secondary: #6B7280;
    --ds-surface-0: #ffffff;
    --ds-card-bg: #ffffff;
    --ds-card-border: #e5e7eb;
    --ds-radius-xl: 12px;
}

/* Base styles */
:root, :host {
    font-family: var(--ds-font-family);
    color: var(--ds-text-primary);
}

body {
    background: var(--ds-app-background, #F5F5F5);
    margin: 0;
}

/* Typography utilities */
.text-h1 {
    font-size: 32px;
    line-height: 40px;
    font-weight: 700;
    letter-spacing: -0.01em;
}

.text-h2 {
    font-size: 24px;
    line-height: 32px;
    font-weight: 700;
    letter-spacing: -0.01em;
}

.text-body {
    font-size: 16px;
    line-height: 24px;
}

.text-caption {
    font-size: 13px;
    line-height: 18px;
    color: var(--ds-text-secondary);
}

/* Brand logo (driven by CSS variables set by the theme) */
.ds-logo {
    display: inline-block;
    background-repeat: no-repeat;
    background-position: left center;
    background-size: contain;
    image-rendering: -webkit-optimize-contrast;
}

.ds-logo--header {
    width: var(--ds-logo-header-w, 120px);
    height: var(--ds-logo-header-h, 28px);
    background-image: var(--ds-logo-header);
}

.app-dark .ds-logo--header {
    background-image: var(--ds-logo-header-dark, var(--ds-logo-header));
}

.ds-logo--mark {
    width: var(--ds-logo-mark-w, 24px);
    height: var(--ds-logo-mark-h, 24px);
    background-image: var(--ds-logo-mark, var(--ds-logo-header));
}

/* Banking shell utilities */
.banking-header {
    position: sticky;
    top: 0;
    z-index: 100;
    background: var(--ds-surface-0);
    border-bottom: 1px solid var(--ds-border-subtle);
}

.banking-sidebar {
    background: var(--ds-surface-0);
    border-right: 1px solid var(--ds-border-subtle);
    height: 100vh;
    position: sticky;
    top: 0;
}

/* Accessibility helper */
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}
```

## Complete Implementation Workflow

### 1. Host Application Setup

```typescript
// apps/small-business-banking/src/app/app.config.ts
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';
import { provideBrandTheme } from '@treXis/theme-system-config';
import { treXisTheme } from '@treXis/ui-theme-treXis';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),
    ...provideBrandTheme(treXisTheme)  // Complete theme: CSS vars + fonts + PrimeNG + logos
  ],
};
```

```typescript
// apps/small-business-banking/src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UiSdkStylesComponent } from '@treXis/ui-sdk';

@Component({
  imports: [RouterModule, UiSdkStylesComponent],
  selector: 'app-root',
  template: `
    <treXis-ui-sdk-styles />  <!-- Injects global CSS + PrimeIcons -->
    <router-outlet />                <!-- MFE shell -->
  `,
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'small-business-banking';
}
```

### 2. Complete Theme Application Flow

**Step-by-Step Theme Application Process:**

```
1. Host App Bootstrap
   ├── provideBrandTheme(treXisTheme) configured in app.config.ts
   └── APP_INITIALIZER triggers ThemeService.apply()

2. ThemeService.apply(treXisTheme)
   ├── Injects CSS Variables to :root
   │   ├── --ds-brand-500: #0A2E3C
   │   ├── --ds-accent-500: #009FB7  
   │   ├── --ds-font-family: Montserrat
   │   ├── --ds-logo-header: url(data:image/svg+xml...)
   │   └── ... (complete token set)
   ├── Applies PrimeNG Preset
   │   ├── Maps semantic colors: primary.500 → var(--ds-brand-500)
   │   ├── Configures component styling
   │   └── Sets CSS layer ordering
   └── Injects Self-Hosted Fonts
       ├── Creates <style id="ds-fonts"> in <head>
       ├── Generates @font-face rules
       └── Preloads critical font files

3. DesignSystemStylesComponent Renders
   ├── Injects ds-globals.css into <head>
   ├── Loads PrimeIcons CSS
   ├── Provides foundation styles
   └── Defines .ds-logo CSS rules

4. MFEs Load with Complete Theming
   ├── All CSS variables available
   ├── PrimeNG components automatically themed
   ├── UI SDK components use theme tokens
   ├── Logos display via CSS variables
   └── Fonts render with preloaded assets

Result: Complete themed application ready for user interaction
```

### 3. MFE Theme Consumption

**Header MFE with Theme-Driven Logo:**
```typescript
// apps/ui-header/src/app/header.component.ts
import { BrandLogoComponent } from '@treXis/ui-sdk';

@Component({
  imports: [ToolbarModule, ButtonModule, BrandLogoComponent],
  template: `
    <p-toolbar styleClass="tui-header">
      <ng-template pTemplate="left">
        <div class="tui-brand">
          <!-- Logo automatically switches with theme -->
          <treXis-brand-logo variant="header" alt="Brand"></treXis-brand-logo>
        </div>
      </ng-template>
      <ng-template pTemplate="right">
        <span class="tui-company-pill">Dynamic Inc</span>
        <button pButton icon="pi pi-envelope" class="tui-icon-btn" />
        <button pButton icon="pi pi-bell" class="tui-icon-btn" />
      </ng-template>
    </p-toolbar>
  `,
  styles: [`
    .tui-header {
      background: var(--ds-brand-500);  /* Theme-driven */
      color: var(--ds-text-inverse);
    }
    .tui-company-pill {
      background: #FFFFFF;
      color: var(--ds-text-primary);
      border-radius: 9999px;
      padding: .35rem .75rem;
      font-weight: 600;
    }
    .tui-icon-btn { color: var(--ds-text-inverse); }
  `]
})
```

**Business Widget with Tiered DS Components:**
```typescript
// libs/business/accounts-transactions-ui/src/lib/accounts-transactions-widget.component.ts
import { DsIconButtonComponent } from '@treXis/ui-sdk/primitives/icon-button';
import { DsCardComponent } from '@treXis/ui-sdk/components/card';
import { DsPillGroupComponent } from '@treXis/ui-sdk/components/pill-group';
import { DsCardListItemComponent } from '@treXis/ui-sdk/components/card-list-item';
import { DsSectionHeaderComponent } from '@treXis/ui-sdk/patterns/section-header';
import { DsCardListComponent } from '@treXis/ui-sdk/patterns/card-list';

@Component({
  imports: [
    CommonModule,
    DsIconButtonComponent,     // Primitive: Styled icon button
    DsCardComponent,           // Component: Card container
    DsPillGroupComponent,      // Component: Filter pills
    DsCardListItemComponent,   // Component: Account list item
    DsSectionHeaderComponent,  // Pattern: Page header
    DsCardListComponent,       // Pattern: List container
    CurrencyPipe
  ],
  template: `
    <!-- All styling comes from DS components -->
    <ds-section-header title="Accounts" subtitle="Available balances">
      <div actions>
        <ds-icon-button icon="pi pi-bars" ariaLabel="List view"></ds-icon-button>
        <ds-icon-button icon="pi pi-th-large" ariaLabel="Grid view"></ds-icon-button>
      </div>
    </ds-section-header>

    <ds-card>
      <div class="hero"><!-- Minimal layout CSS --></div>
    </ds-card>

    <div class="filters">
      <ds-pill-group [labels]="filters" [(index)]="filterIndex"></ds-pill-group>
    </div>

    <ds-card-list>
      <ds-card-list-item
        *ngFor="let a of accounts(); trackBy: byId"
        [title]="a.name"
        [amount]="(a.balance | currency : a.currency : 'symbol' : '1.2-2') || ''"
        (primaryClick)="openAccount(a)"
      />
    </ds-card-list>
  `,
  styleUrls: ['./widget.styles.css']  // Only layout/composition CSS
})
```

##  Theme-Driven Logo System

### Logo Component Implementation

```typescript
// libs/ui/ui-sdk/src/lib/brand-logo.component.ts
@Component({
  selector: 'treXis-brand-logo',
  standalone: true,
  template: `
    <span
      class="ds-logo"
      [class.ds-logo--header]="variant === 'header'"
      [class.ds-logo--mark]="variant === 'mark'"
      [attr.aria-label]="alt || 'Brand logo'"
      role="img"
    ></span>
  `
})
export class BrandLogoComponent {
  /** 'header' (default) or 'mark' */
  @Input() variant: 'header' | 'mark' = 'header';
  @Input() alt = 'Brand';
}
```

### Logo Switching Mechanism

**treXis Theme:**
```typescript
const TREXIS_HEADER_SVG = `<svg><!-- treXis logo --></svg>`;
'--ds-logo-header': dataUrl(TREXIS_HEADER_SVG),
'--ds-logo-header-w': '120px',
```

**Zifi Theme:**
```typescript
const ZIFI_HEADER_SVG = `<svg><!-- Zifi logo --></svg>`;
'--ds-logo-header': dataUrl(ZIFI_HEADER_SVG),
'--ds-logo-header-w': '110px',
```

**Result:** Logo automatically switches when theme provider changes, no MFE rebuilds required.

##  Complete Brand Switching

### Development Time Theme Switch

```typescript
// Switch from treXis to Zifi theme
import { zifiTheme } from '@treXis/ui-theme-zifi';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes),
    ...provideBrandTheme(zifiTheme)  // ← Complete theme switch
  ]
};
```

**What Updates Automatically:**
- All CSS variables (`--ds-brand-500`, `--ds-accent-500`, etc.)
- PrimeNG component styling (buttons, cards, toolbars)
- Typography (`--ds-font-family` switches to theme font)
- Logo images (`--ds-logo-header` switches to theme logo)
- All MFE components using CSS variables
- All UI SDK components

### Asset Management

**Font Assets:**
```typescript
// Fonts served from theme-specific paths
'/assets/treXis/fonts/Montserrat-VariableFont_wght.ttf'
'/assets/zifi/fonts/Montserrat-VariableFont_wght.ttf'
```

**Logo Assets:**
```typescript
// Logos embedded as data-URI SVGs (no asset files needed)
'--ds-logo-header': 'url("data:image/svg+xml;utf8,%3Csvg...")'
```

## UI SDK Integration

### Tiered Component Architecture

**Primitives (Atoms):**
```typescript
import { DsIconButtonComponent } from '@treXis/ui-sdk/primitives/icon-button';
import { DsPillComponent } from '@treXis/ui-sdk/primitives/pill';
```

**Components (Molecules):**
```typescript
import { DsCardComponent } from '@treXis/ui-sdk/components/card';
import { DsPillGroupComponent } from '@treXis/ui-sdk/components/pill-group';
import { DsCardListItemComponent } from '@treXis/ui-sdk/components/card-list-item';
```

**Patterns (Organisms):**
```typescript
import { DsSectionHeaderComponent } from '@treXis/ui-sdk/patterns/section-header';
import { DsCardListComponent } from '@treXis/ui-sdk/patterns/card-list';
```

### Component Styling Philosophy

**UI SDK Components:**
- All styling encapsulated within components
- Use CSS variables for theme-driven colors/fonts
- No external CSS dependencies
- Consistent across all MFEs

**Widget/MFE Styles:**
- Only layout and composition CSS
- Business-specific spacing and arrangement
- Consume UI SDK components for all UI elements
- Minimal, maintainable stylesheets

## Best Practices & Guidelines

### For Theme Developers

**DO:**
- Define comprehensive CSS variable sets following naming conventions
- Include logo data-URIs for zero asset dependencies
- Map semantic colors in PrimeNG presets
- Provide self-hosted fonts with preloading
- Test with multiple MFEs to ensure consistency

**DON'T:**
- Break CSS variable naming conventions (`--ds-*`)
- Use external font CDNs (self-host for performance)
- Create theme-specific components
- Override PrimeNG styles directly outside presets

### For MFE Developers

**DO:**
- Use tiered UI SDK component imports for tree-shaking
- Reference CSS variables: `var(--ds-brand-500)`
- Import utilities from root: `@treXis/ui-sdk`
- Use minimal, layout-only CSS in widgets
- Leverage PrimeNG components for automatic theming

**DON'T:**
- Use Tailwind utilities directly in MFEs
- Hardcode colors, fonts, or dimensions
- Import theme packages directly in MFEs
- Create custom styled components (use UI SDK instead)

### For System Architects

**DO:**
- Maintain clear separation: Theme → UI SDK → MFE
- Use secondary entry points for component organization
- Implement atomic design principles (primitives/components/patterns)
- Ensure CSS injection happens once per application
- Plan for future theme additions

**DON'T:**
- Couple MFEs directly to specific themes
- Allow styling to leak between architectural layers
- Skip the UI SDK for custom components
- Use multiple CSS injection points

##  Testing & Validation

### Theme Testing Checklist

**Visual Testing:**
- [ ] All MFEs render with correct brand colors
- [ ] Typography uses theme-specified font family
- [ ] Logo displays correctly in header
- [ ] PrimeNG components follow theme preset
- [ ] Dark mode variants work (if implemented)

**Functional Testing:**
- [ ] Theme switching updates all components
- [ ] CSS variables are properly injected
- [ ] Fonts load and display correctly
- [ ] Logo switches between themes
- [ ] No console errors during theme application

**Performance Testing:**
- [ ] Fonts preload correctly for faster rendering
- [ ] CSS injection happens during app initialization
- [ ] No FOUC (Flash of Unstyled Content)
- [ ] Logo data-URIs load instantly
- [ ] Tree-shaking works for DS components

### Debug Commands

```bash
# Build all theme-related libraries
npm run build:libs

# Test specific themes
nx serve small-business-banking  # treXis theme
nx serve employee-banking        # Alternative theme (if configured)

# Check individual library builds
nx build ui-theme-treXis
nx build ui-theme-zifi
nx build theme-system-config
nx build ui-sdk

# Verify CSS variables in browser
console.log(getComputedStyle(document.documentElement).getPropertyValue('--ds-brand-500'));
```

## Architecture Reference

### Key Files & Their Responsibilities

```
libs/ui-theme-treXis/src/lib/theme.ts          # Complete treXis theme config
libs/ui/ui-theme-zifi/src/lib/theme.ts            # Complete Zifi theme config
libs/ui/theme-system-config/src/lib/
  ├── provide-brand-theme.ts                   # Theme provider function
  ├── theme.service.ts                         # Theme application service
  └── types.ts                                 # Theme configuration types
libs/ui/ui-sdk/src/
  ├── lib/
  │   ├── styles-injector.component.ts         # Global CSS injection
  │   └── brand-logo.component.ts              # Theme-driven logo
  ├── primitives/                              # Atomic components
  ├── components/                              # Molecular components
  ├── patterns/                                # Organism patterns
  └── styles/ds-globals.css                    # Foundation CSS + PrimeIcons
apps/small-business-banking/src/app/
  ├── app.config.ts                            # Theme provider configuration
  └── app.component.ts                         # CSS injection setup
```

### CSS Variable Naming Convention

```css
/* Brand colors */
--ds-brand-{50-950}           /* Primary brand scale */
--ds-accent-{500-600}         /* Accent/highlight colors */

/* Logo assets */
--ds-logo-header              /* Header logo (data-URI) */
--ds-logo-header-w            /* Header logo width */
--ds-logo-header-h            /* Header logo height */
--ds-logo-header-dark         /* Dark mode variant */
--ds-logo-mark                /* Compact mark version */

/* Typography */
--ds-font-family              /* Primary font stack */
--ds-font-h1-{size|weight}    /* Heading 1 tokens */
--ds-font-body-{size|weight}  /* Body text tokens */

/* Semantic colors */
--ds-text-{primary|secondary|inverse|muted}
--ds-bg-{primary|secondary}
--ds-surface-0
--ds-app-background

/* Component tokens */
--ds-cta-{bg|text|border}
--ds-card-{bg|border|shadow}
--ds-focus-ring-shadow
```

### Architecture Principles

1. **Single Source of Truth**: Theme packages define all design tokens
2. **CSS Variables**: Enable instant theme switching without rebuilds
3. **PrimeNG Integration**: Leverage preset system for automatic component theming
4. **Self-Hosted Assets**: Fonts and logos controlled by theme system
5. **MFE Independence**: Each MFE consumes themes without tight coupling
6. **Atomic Design**: Clear component hierarchy with proper encapsulation
7. **Tree Shaking**: Secondary entry points for optimal bundle sizes

---

*This complete theming system enables consistent, maintainable, and instantly switchable branding across the entire microfrontend architecture while providing a scalable foundation for future theme additions.*
