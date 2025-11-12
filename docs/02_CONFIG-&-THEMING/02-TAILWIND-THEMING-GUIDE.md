# Tailwind + Theme System Integration Guide

This guide covers the new **pure Tailwind CSS** approach for the TXB Design System, replacing custom `.txb-*` utility classes with theme-driven CSS variables and standard Tailwind utilities.

## 🎯 Overview

The TXB Design System now uses:
- **Pure Tailwind utilities** (no custom `.txb-*` classes)
- **CSS variables** for dynamic theming (`--ds-*` tokens)
- **PrimeNG preset integration** for component styling
- **Component-specific overrides** when needed

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           THEME DEFINITION LAYER                               │
│  libs/ui-theme-{tenant}/src/lib/theme.ts                                       │
│  ├── CSS Variables ────────────► --ds-brand-500, --ds-accent-500, etc.         │
│  ├── PrimeNG Preset ───────────► definePreset() configuration                  │
│  └── Assets ───────────────────► Fonts, logos, icons                           │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                          TAILWIND CONFIGURATION                                │
│  libs/ui/ui-sdk/tailwind.config.ts                                             │
│  ├── Color Mapping ────────────► brand: { 500: 'var(--ds-brand-500)' }         │
│  ├── Content Paths ────────────► MFE templates included                        │
│  └── Safelist ─────────────────► Prevent purging of MFE classes               │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              UI-SDK COMPONENTS                                 │
│  ├── Pure Tailwind Classes ───► bg-brand-500, text-accent-600, etc.            │
│  ├── Theme Variables ──────────► currentColor, CSS variable inheritance        │
│  └── Component Overrides ──────► Custom CSS files for complex styling         │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                 MFE USAGE                                      │
│  ├── StylesInjectorComponent ──► Injects compiled UI-SDK CSS                   │
│  ├── UI-SDK Components ────────► <txb-topbar>, <txb-icon-button>, etc.         │
│  └── No Direct Tailwind ───────► MFEs consume compiled CSS, not raw Tailwind   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

## 🎨 Theme Definition

### CSS Variables

All theming is driven by CSS variables with the `--ds-*` prefix:

```typescript
// libs/ui-theme-treXis/src/lib/theme.ts
export const treXisCssVars: Record<string, string> = {
  // Brand colors (primary brand identity)
  '--ds-brand-50': '#E7F3F7',   '--ds-brand-100': '#D0E7EF',
  '--ds-brand-200': '#A2CFDF',  '--ds-brand-300': '#74B7CF',
  '--ds-brand-400': '#459FBE',  '--ds-brand-500': '#0A2E3C',  // Primary brand
  '--ds-brand-600': '#082733',  '--ds-brand-700': '#061F29',
  '--ds-brand-800': '#041820',  '--ds-brand-900': '#031016',
  '--ds-brand-950': '#020A0E',

  // Accent colors (interactive elements)
  '--ds-accent-500': '#009FB7',  // treXis teal
  '--ds-accent-600': '#007E93',

  // Surface colors (backgrounds)
  '--ds-surface-0': '#FFFFFF',
  '--ds-app-background': '#F5F5F5',

  // Text colors
  '--ds-text-primary': '#111827',
  '--ds-text-secondary': '#6B7280',
  '--ds-text-inverse': '#FFFFFF',

  // Gray scale
  '--ds-gray-50': '#F9FAFB',   '--ds-gray-100': '#F3F4F6',
  '--ds-gray-200': '#E5E7EB',  '--ds-gray-300': '#D1D5DB',
  '--ds-gray-400': '#9CA3AF',  '--ds-gray-500': '#6B7280',
  '--ds-gray-600': '#4B5563',  '--ds-gray-700': '#374151',
  '--ds-gray-800': '#1F2937',  '--ds-gray-900': '#111827',

  // Status colors
  '--ds-success-50': '#ECFDF5', '--ds-success-600': '#0A8A38',
  '--ds-warning-50': '#FFF7ED', '--ds-warning-600': '#F18609',
  '--ds-error-50': '#FEF2F2',   '--ds-error-600': '#D11F13',
  '--ds-info-50': '#EFF6FF',    '--ds-info-600': '#1C5CFD',

  // Typography
  '--ds-font-family': 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',

  // Assets (SVG data URLs)
  '--ds-logo-header': dataUrl(TREXIS_HEADER_SVG),
  '--ds-icon-accounts': dataUrl(TREXIS_ACCOUNTS_SVG),
  '--ds-icon-move-money': dataUrl(TREXIS_MOVE_MONEY_SVG),
  '--ds-icon-contact': dataUrl(TREXIS_CONTACT_SVG),

  // PrimeIcons classes for header actions
  '--ds-icon-mail': 'pi pi-envelope',
  '--ds-icon-notifications': 'pi pi-bell',
  '--ds-icon-profile': 'pi pi-user',
  '--ds-icon-chevron-down': 'pi pi-chevron-down',
};
```

### PrimeNG Preset Integration

```typescript
// libs/ui-theme-treXis/src/lib/theme.ts
export const treXisPreset = definePreset({ preset: 'lara' }, {
  semantic: {
    primary: {
      50:'var(--ds-brand-50)', 100:'var(--ds-brand-100)', 200:'var(--ds-brand-200)',
      300:'var(--ds-brand-300)', 400:'var(--ds-brand-400)', 500:'var(--ds-brand-500)',
      600:'var(--ds-brand-600)', 700:'var(--ds-brand-700)', 800:'var(--ds-brand-800)',
      900:'var(--ds-brand-900)', 950:'var(--ds-brand-950)'
    },
    colorScheme: {
      light: {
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
    // Component-specific overrides
    message: {
      root: {
        borderRadius: '0',
        padding: '.75rem 1rem',
        width: '100%',
        minHeight: '3rem'
      },
      text: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        color: 'var(--ds-text-primary, #111827)'
      },
      icon: {
        size: '1rem',
        color: 'var(--ds-accent-600, #007E93)'
      },
      info: {
        background: 'color-mix(in srgb, var(--ds-accent-500, #009FB7) 14%, transparent)',
        borderColor: 'var(--ds-accent-500, #009FB7)',
        color: 'var(--ds-text-primary, #111827)'
      }
    }
  }
});
```

## ⚙️ Tailwind Configuration

### Color Mapping

```typescript
// libs/ui/ui-sdk/tailwind.config.ts
import type { Config } from 'tailwindcss';

const mapScale = (keys: string[], prefix: string) =>
  Object.fromEntries(keys.map(k => [k, `var(--${prefix}-${k})`]));

const shades = ['50','100','200','300','400','500','600','700','800','900','950'];

export default {
  content: [
    './src/**/*.{html,ts,css}',
    // Include MFE paths to prevent purging
    '../../apps/ui-header/src/**/*.{html,ts}',
    '../../apps/ui-sidebar/src/**/*.{html,ts}',
    '../../apps/small-business-banking/src/**/*.{html,ts}',
  ],
  darkMode: ['class', '.app-dark'],
  theme: {
    extend: {
      colors: {
        // Map to CSS variables for dynamic theming
        brand: mapScale(shades, 'ds-brand'),
        gray: mapScale(shades, 'ds-gray'),
        accent: {
          50: 'var(--ds-accent-50, var(--ds-brand-50))',
          100: 'var(--ds-accent-100, var(--ds-brand-100))',
          // ... with fallbacks to brand colors
          500: 'var(--ds-accent-500)',
          600: 'var(--ds-accent-600)',
          // ...
        },
        surface: {
          0: 'var(--ds-surface-0)',
          50: 'var(--ds-app-background, #F5F5F5)',
          100: 'var(--ds-gray-100)',
          // ...
        },
        text: {
          primary: 'var(--ds-text-primary)',
          secondary: 'var(--ds-text-secondary)',
          inverse: 'var(--ds-text-inverse)',
        }
      }
    }
  },
  plugins: [],
  corePlugins: { preflight: false },
  safelist: [
    // Prevent purging of classes used in MFEs
    { pattern: /^bg-(brand|gray|accent)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^text-(brand|gray|accent)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^text-text-(primary|secondary|inverse)$/ },
    'flex', 'inline-flex', 'items-center', 'gap-4', 'px-4', 'py-2',
    'rounded', 'rounded-lg', 'text-sm', 'font-medium', 'transition-colors',
    // Add specific classes used by MFEs
  ]
} satisfies Config;
```

### Content Paths and Safelist

**Critical**: MFE templates must be included in `content` array or classes added to `safelist` to prevent Tailwind from purging classes used in MFEs.

## 🧩 Component Implementation

### UI-SDK Components (Pure Tailwind)

```typescript
// libs/ui/ui-sdk/src/atoms/icon-button/icon-button.component.ts
@Component({
  selector: 'txb-icon-button',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  template: `
    <div class="relative inline-block">
      <p-button
        [icon]="icon"
        [rounded]="true"
        [text]="true"
        [severity]="severity"
        [size]="size"
        [ariaLabel]="ariaLabel"
        [styleClass]="styleClass"
        (onClick)="pressed.emit($event)"
      />
      <!-- Notification dot -->
      <span *ngIf="dot"
            class="absolute top-1 right-1 inline-block w-2 h-2 rounded-full"
            [ngClass]="dotColorClass">
      </span>
    </div>
  `
})
export class TxbIconButtonComponent {
  @Input() icon?: string;
  @Input() severity: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'help' | 'danger' | 'contrast' | undefined = undefined;
  @Input() size: 'small' | 'large' | undefined = undefined;
  @Input() ariaLabel?: string;
  @Input() dot = false;
  @Input() dotColorClass = 'bg-error-600'; // Uses theme variable
  @Input() styleClass = '';
  @Output() pressed = new EventEmitter<MouseEvent>();
}
```

### MFE Usage (Consumes Compiled CSS)

```typescript
// apps/ui-header/src/app/header.component.ts
@Component({
  selector: 'ui-header',
  standalone: true,
  imports: [CommonModule, TxbTopbarComponent, TxbIconButtonComponent, TxbCompanyPillComponent],
  template: `
    <div class="w-full">
      <txb-topbar [showDefaultBrand]="false" [showDefaultActions]="false" class="w-full">
        <div txbBrand class="flex items-center">
          <txb-brand-logo variant="header" alt="Brand Logo"></txb-brand-logo>
        </div>

        <nav txbActions class="inline-flex items-center gap-[15px]">
          <!-- Company pill using theme variables -->
          <txb-company-pill
            [label]="companyName()"
            [open]="companyOpen()"
            ariaLabel="Company selector"
            (clicked)="onCompanyClick()"
            (openChange)="companyOpen.set($event)">
          </txb-company-pill>

          <!-- Icon buttons with theme-aware icons -->
          <txb-icon-button
            ariaLabel="Inbox"
            [icon]="getThemeIcon('mail')"
            [dot]="true">
          </txb-icon-button>

          <txb-icon-button
            ariaLabel="Notifications"
            [icon]="getThemeIcon('notifications')"
            [dot]="true"
            dotColorClass="bg-error-600">
          </txb-icon-button>
        </nav>
      </txb-topbar>
    </div>
  `
})
export class HeaderComponent {
  companyName = signal('Dynamic Inc');
  companyOpen = signal(false);

  /** Get icon class from theme CSS variables */
  getThemeIcon(iconKey: string): string {
    const varName = `--ds-icon-${iconKey}`;
    const iconClass = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    return iconClass || 'pi pi-question'; // fallback
  }

  onCompanyClick() {
    console.log('Company pill clicked:', this.companyName());
  }
}
```

## 🎛️ Component Overrides

When Tailwind utilities aren't sufficient, create component-specific CSS files:

### Company Pill Override Example

```css
/* libs/ui/ui-sdk/src/styles/components/company-pill.css */

/* Company Pill - PrimeNG p-button with custom pill styling using Tailwind */
.company-pill.p-button {
  /* Use @apply for simple utilities */
  @apply inline-flex items-center gap-2.5 px-2.5 py-[7px] h-[29px];
  @apply bg-gray-100 rounded-[23px] cursor-pointer;
  @apply text-xs font-medium text-text-primary;
  @apply transition-all duration-200;
  
  /* Use pure CSS for complex properties */
  border: none;
  box-shadow: none;
}

.company-pill.p-button:hover {
  /* Complex color-mix not available in Tailwind */
  background: color-mix(in srgb, var(--ds-gray-100) 80%, white);
  border: none;
  box-shadow: none;
}

.company-pill.p-button:focus {
  @apply outline-none;
  border: none;
  /* Complex box-shadow with CSS variables */
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ds-brand-500) 50%, transparent);
}

/* Reset PrimeNG default styles */
.company-pill.p-button .p-button-label {
  @apply m-0 p-0 -mt-px;
  font-size: inherit;
  font-weight: inherit;
}

.company-pill.p-button .p-button-icon {
  @apply m-0 text-xs opacity-80 transition-transform duration-200;
}

/* Rotate icon when open */
.company-pill.p-button[aria-expanded="true"] .p-button-icon {
  @apply rotate-180;
}
```

### Import Component Styles

```css
/* libs/ui/ui-sdk/src/styles.css */
@import './styles/tailwind.entry.css';
@import './styles/txb-globals.css';
@import './styles/icons.css';

/* Component-specific overrides */
@import './styles/components/company-pill.css';
```

## 🎯 Theme-Aware Icons

### SVG Icons with CSS Variables

```typescript
// libs/ui-theme-treXis/src/lib/theme.ts
const TREXIS_ACCOUNTS_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="25" viewBox="0 0 26 25" fill="none">
  <path d="M19.65 6.6H16.8V4.8C16.8..." fill="currentColor"/>
</svg>
`.trim();

export const treXisCssVars: Record<string, string> = {
  // SVG icons as data URLs
  '--ds-icon-accounts': dataUrl(TREXIS_ACCOUNTS_SVG),
  '--ds-icon-move-money': dataUrl(TREXIS_MOVE_MONEY_SVG),
  '--ds-icon-contact': dataUrl(TREXIS_CONTACT_SVG),
};
```

### Masked Icon Implementation

```typescript
// apps/ui-sidebar/src/app/sidebar.component.ts
@Component({
  selector: 'ui-sidebar',
  template: `
    <nav class="ui-sidebar-rail w-20 min-h-screen bg-surface-0 border-r border-gray-200">
      <a *ngFor="let item of items; let i = index"
         class="flex flex-col items-center gap-[5px] px-[25.5px] py-4
                text-[9px] font-bold uppercase tracking-[0.18px]
                border-b border-gray-200 transition-opacity hover:opacity-80"
         [class.bg-gray-100]="i === activeIndex()"
         [class.text-accent-500]="i === activeIndex()"
         [class.text-brand-500]="i !== activeIndex()"
         [routerLink]="item.route">
        
        <!-- Theme-aware masked icon -->
        <span *ngIf="item.iconCssVar"
              class="w-[25px] h-[25px] inline-block nav-icon"
              [style.--icon-url]="'var(' + item.iconCssVar + ')'"
              aria-hidden="true">
        </span>
        
        <span class="text-center">{{ item.label }}</span>
      </a>
    </nav>
  `,
  styles: [`
    /* Scoped to sidebar only */
    .ui-sidebar-rail a { text-decoration: none; }
    
    /* Masked icon inherits currentColor */
    .nav-icon {
      background-color: currentColor;
      -webkit-mask-image: var(--icon-url);
              mask-image: var(--icon-url);
      -webkit-mask-repeat: no-repeat;   mask-repeat: no-repeat;
      -webkit-mask-position: center;    mask-position: center;
      -webkit-mask-size: contain;       mask-size: contain;
    }
  `]
})
export class SidebarComponent {
  items: SidebarItem[] = [
    {
      id: 'accounts',
      label: 'ACCOUNTS',
      iconCssVar: '--ds-icon-accounts', // Theme provides SVG
      route: '/accounts'
    },
    // ...
  ];
}
```

## 🚀 Migration from .txb-* Classes

### Before (Custom Utility Classes)

```html
<!-- OLD: Custom .txb-* utility classes -->
<div class="txb-card txb-card--hover">
  <div class="txb-card__header">
    <h3 class="txb-heading-3">Card Title</h3>
  </div>
  <div class="txb-card__body">
    <p class="txb-body-text">Card content</p>
  </div>
</div>
```

### After (Pure Tailwind + Theme Variables)

```html
<!-- NEW: Pure Tailwind utilities with theme variables -->
<div class="bg-surface-0 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
  <div class="p-4 border-b border-gray-200">
    <h3 class="text-lg font-semibold text-text-primary">Card Title</h3>
  </div>
  <div class="p-4">
    <p class="text-sm text-text-secondary">Card content</p>
  </div>
</div>
```

### Component Migration Example

```typescript
// BEFORE: Custom CSS classes
@Component({
  template: `
    <button class="txb-pill txb-pill--active">
      Filter
    </button>
  `
})

// AFTER: Pure Tailwind + theme variables
@Component({
  template: `
    <button class="inline-flex items-center gap-2 px-3 py-1 
                   bg-surface-0 border border-gray-400 rounded-full
                   text-xs font-medium text-text-primary
                   hover:bg-gray-50 hover:border-gray-300
                   transition-colors cursor-pointer"
            [class.bg-accent-50]="active"
            [class.border-accent-500]="active"
            [class.text-accent-600]="active">
      Filter
    </button>
  `
})
```

## 📋 Best Practices

### 1. Always Use Theme Variables

```css
/* ✅ CORRECT: Theme-aware colors */
.custom-component {
  background: var(--ds-surface-0);
  color: var(--ds-text-primary);
  border: 1px solid var(--ds-gray-200);
}

/* ❌ INCORRECT: Hardcoded colors */
.custom-component {
  background: #ffffff;
  color: #111827;
  border: 1px solid #e5e7eb;
}
```

### 2. Scope Component-Specific Styles

```css
/* ✅ CORRECT: Scoped selectors */
.ui-sidebar-rail a { text-decoration: none; }
.company-pill.p-button { /* overrides */ }

/* ❌ INCORRECT: Global selectors */
a { text-decoration: none; }
button { /* overrides */ }
```

### 3. Prefer Tailwind, Override When Necessary

```typescript
// ✅ CORRECT: Use Tailwind utilities first
@Component({
  template: `
    <div class="flex items-center gap-4 p-4 bg-surface-0 rounded-lg">
      <!-- Simple styling with Tailwind -->
    </div>
  `
})

// Only create custom CSS for complex cases:
// - color-mix() functions
// - Complex animations
// - PrimeNG overrides
```

### 4. Include MFE Paths in Tailwind Config

```typescript
// ✅ CORRECT: Include all consuming apps
export default {
  content: [
    './src/**/*.{html,ts,css}',
    '../../apps/ui-header/src/**/*.{html,ts}',
    '../../apps/ui-sidebar/src/**/*.{html,ts}',
    '../../apps/small-business-banking/src/**/*.{html,ts}',
  ],
  // ...
};

// ❌ INCORRECT: Missing MFE paths leads to purged classes
export default {
  content: ['./src/**/*.{html,ts,css}'],
  // MFE classes will be purged!
};
```

## 🔧 Troubleshooting

### Classes Not Applied in MFEs

**Problem**: Tailwind classes work in UI-SDK but not in MFEs.

**Solution**: Add MFE paths to `content` array or use `safelist`:

```typescript
// tailwind.config.ts
export default {
  content: [
    './src/**/*.{html,ts,css}',
    '../../apps/*/src/**/*.{html,ts}', // Include all apps
  ],
  safelist: [
    // Or safelist specific patterns
    { pattern: /^(bg|text|border)-(brand|accent|gray)/ }
  ]
};
```

### Theme Colors Not Working

**Problem**: `bg-brand-500` shows as gray instead of theme color.

**Solution**: Check CSS variable mapping and ensure theme is applied:

```typescript
// 1. Verify tailwind.config.ts color mapping
colors: {
  brand: mapScale(shades, 'ds-brand'), // Maps to --ds-brand-*
}

// 2. Verify theme provides variables
export const themeCssVars = {
  '--ds-brand-500': '#0A2E3C', // Must be defined
};

// 3. Verify theme is applied in host app
provideBrandTheme(treXisTheme) // Must be in providers
```

### PrimeNG Components Not Themed

**Problem**: PrimeNG components don't reflect theme colors.

**Solution**: Use `definePreset` to map theme variables:

```typescript
export const themePreset = definePreset({ preset: 'lara' }, {
  semantic: {
    primary: {
      500: 'var(--ds-brand-500)', // Maps brand to PrimeNG primary
    }
  },
  components: {
    button: {
      background: 'var(--ds-brand-500)', // Direct mapping
    }
  }
});
```

## 📚 Related Documentation

- **[Theming System Guide](../THEMING-SYSTEM.md)** - Complete theming architecture
- **[Component Migration Guide](../COMPONENT-MIGRATION.md)** - Step-by-step migration from .txb-* classes
- **[Tailwind Configuration Reference](./TAILWIND-CONFIG.md)** - Complete config documentation
- **[CSS Variable Reference](./CSS-VARIABLES.md)** - All available design tokens
