# TXB Design System Component Guide

## 🎯 Overview

This guide provides comprehensive examples and best practices for using the **TXB Design System** components in your Angular multi-tenant applications.

### 🏗️ Architecture Note

**Components contain NO styles** - all styling comes from:
- **PrimeNG presets** (via `definePreset`) for PrimeNG component theming
- **Tailwind plugins** for TXB utility classes and custom components
- **CSS variables** (`--ds-*` tokens) for tenant customization

This separation ensures optimal performance, consistency, and multi-tenant flexibility.

## 🏷️ TXB Prefix Convention

### What is TXB?

All UI SDK components and CSS classes use the **`txb-`** prefix:

- **`txb-`** = **treXis Design System prefix**
- **Purpose**: Namespace for all treXis Design System components and utilities
- **Scope**: All components, CSS classes, and design system utilities
- **Multi-tenant safe**: Design system works with any tenant brand configuration

### Component Selectors

```html
<!-- All component selectors use txb- prefix -->
<txb-card>...</txb-card>
<txb-pill>...</txb-pill>
<txb-app-shell>...</txb-app-shell>
<txb-topbar>...</txb-topbar>
<txb-brand-logo>...</txb-brand-logo>
```

### CSS Classes

```css
/* All CSS classes use txb- prefix with BEM */
.txb-card               /* Component block */
.txb-card__header       /* Component element */
.txb-card--hover        /* Component modifier */
.txb-shell              /* Layout block */
.txb-shell__main        /* Layout element */
```

### Import Names

```typescript
// TypeScript class names use TxbXxxComponent pattern
import { TxbCardComponent } from '@trexis/ui-sdk-molecules/card';
import { TxbPillComponent } from '@trexis/ui-sdk-atoms/pill';
import { TxbAppShellComponent } from '@trexis/ui-sdk-organisms/app-shell';
```

### Component Variants

The `variant` property applies **BEM modifier classes** to components:

```typescript
// Variant property maps to BEM modifier classes
<txb-card variant="txb-card--hover">        // Adds hover effects
<txb-card variant="txb-card--elevated">     // Adds elevated shadow
<txb-card variant="txb-card--compact">      // Reduces padding

// Multiple variants (space-separated)
<txb-card variant="txb-card--hover txb-card--elevated">

// Conditional variants
<txb-card [variant]="isImportant ? 'txb-card--highlighted' : ''">
```

**How variants work:**
1. **Component** receives `variant` string as input
2. **Template** applies variant as CSS class: `[class]="'txb-card ' + variant"`
3. **Tailwind plugin** defines the modifier styles
4. **Result**: Component gets additional styling based on variant

**Available variants per component:**
```css
/* Card variants */
.txb-card--hover         /* Hover effects */
.txb-card--elevated      /* Enhanced shadow */
.txb-card--compact       /* Reduced padding */

/* Pill variants */  
.txb-pill--active        /* Active state styling */
.txb-pill--large         /* Larger size */
.txb-pill--small         /* Smaller size */

/* Button variants */
.txb-button--secondary   /* Secondary styling */
.txb-button--outline     /* Outline style */
.txb-button--ghost       /* Ghost/minimal style */
```

### Benefits in Microfrontends

```css
/* ✅ UI SDK styles - isolated with txb- prefix */
.txb-card { background: var(--ds-surface-0); }

/* ✅ Host app styles - no conflicts */
.app-card { background: var(--app-primary); }

/* ✅ Tenant-specific styles - no conflicts */
.tenant-card { background: var(--tenant-brand); }

/* ✅ Other MFE styles - no conflicts */
.payment-card { background: var(--payment-accent); }

/* ✅ Multi-tenant safe - same classes, different variables */
/* Tenant A: --ds-surface-0: #ffffff, --ds-brand-500: #1a365d */
/* Tenant B: --ds-surface-0: #f8fafc, --ds-brand-500: #553c9a */
```

## 🔹 Atoms

### TxbPillComponent

Interactive filter/tag component for selections.

#### Basic Usage

```typescript
import { TxbPillComponent } from '@trexis/ui-sdk-atoms/pill';

@Component({
  imports: [TxbPillComponent],
  template: `
    <txb-pill [active]="isSelected" (toggled)="onToggle()">
      Filter Name
    </txb-pill>
  `
})
```

#### Properties

```typescript
@Input() active: boolean = false;        // Whether pill is active
@Output() toggled = new EventEmitter();  // Emitted when clicked
```

#### CSS Classes

```css
.txb-pill              /* Base pill styles */
.txb-pill--active      /* Active state modifier */
```

#### Usage Examples

```html
<!-- Filter pills -->
<txb-pill [active]="filter === 'all'" (toggled)="setFilter('all')">All</txb-pill>
<txb-pill [active]="filter === 'pending'" (toggled)="setFilter('pending')">Pending</txb-pill>

<!-- Status pills with variants -->
<txb-pill [active]="status === 'approved'" variant="txb-pill--large">Approved</txb-pill>
<txb-pill [active]="status === 'rejected'" variant="txb-pill--small">Rejected</txb-pill>

<!-- Conditional variants -->
<txb-pill 
  [active]="isSelected" 
  [variant]="isImportant ? 'txb-pill--highlighted' : ''"
  (toggled)="onToggle()">
  Important Filter
</txb-pill>
```

#### **Variant Explanation**
- **`variant="txb-pill--large"`**: Applies larger pill styling
- **`variant="txb-pill--small"`**: Applies smaller pill styling  
- **`variant="txb-pill--highlighted"`**: Applies special highlighting
- **Multiple variants**: `variant="txb-pill--large txb-pill--highlighted"`

### TxbIconButtonComponent

Interactive icon-only button for actions.

#### Basic Usage

```typescript
import { TxbIconButtonComponent } from '@trexis/ui-sdk-atoms/icon-button';

@Component({
  imports: [TxbIconButtonComponent],
  template: `
    <txb-icon-button 
      [active]="view === 'grid'" 
      (clicked)="setView('grid')"
      icon="pi pi-th-large"
      label="Grid View">
    </txb-icon-button>
  `
})
```

#### Properties

```typescript
@Input() active: boolean = false;        // Whether button is active
@Input() icon: string = '';              // PrimeIcons class
@Input() label: string = '';             // Accessibility label
@Output() clicked = new EventEmitter();  // Click event
```

### TxbBrandLogoComponent

Theme-aware brand logo component.

#### Basic Usage

```typescript
import { TxbBrandLogoComponent } from '@trexis/ui-sdk-atoms/brand-logo';

@Component({
  imports: [TxbBrandLogoComponent],
  template: `
    <txb-brand-logo 
      variant="header" 
      alt="Company Logo"
      class="w-8 h-8">
    </txb-brand-logo>
  `
})
```

#### Properties

```typescript
@Input() alt: string = 'Brand';          // Alt text for accessibility
@Input() w?: string;                     // Override width
@Input() h?: string;                     // Override height
```

## 🔸 Molecules

### TxbCardComponent

Flexible content container with consistent styling.

#### Basic Usage

```typescript
import { TxbCardComponent } from '@trexis/ui-sdk-molecules/card';

@Component({
  imports: [TxbCardComponent],
  template: `
    <txb-card variant="txb-card--hover">
      <div class="txb-card__header">
        <h3>Card Title</h3>
      </div>
      <div class="txb-card__body">
        <p>Card content goes here</p>
      </div>
    </txb-card>
  `
})
```

#### Properties

```typescript
@Input() variant: string = '';           // BEM modifier class(es)
```

#### CSS Structure

```css
.txb-card              /* Base card */
.txb-card__header      /* Card header section */
.txb-card__body        /* Card body section */
.txb-card__footer      /* Card footer section */
.txb-card--hover       /* Hover effect modifier */
.txb-card--elevated    /* Elevated shadow modifier */
.txb-card--compact     /* Reduced padding modifier */
```

#### Variant Usage Examples

```html
<!-- Basic card -->
<txb-card>
  <div class="txb-card__body">Basic content</div>
</txb-card>

<!-- Card with hover effects -->
<txb-card variant="txb-card--hover">
  <div class="txb-card__body">Hover for effects</div>
</txb-card>

<!-- Elevated card with compact padding -->
<txb-card variant="txb-card--elevated txb-card--compact">
  <div class="txb-card__body">Elevated and compact</div>
</txb-card>

<!-- Conditional variant -->
<txb-card [variant]="isHighlighted ? 'txb-card--highlighted' : 'txb-card--hover'">
  <div class="txb-card__body">Dynamic styling</div>
</txb-card>
```

**How variants work:**
1. **Pass variant string** to component: `variant="txb-card--hover"`
2. **Component applies class**: `[class]="'txb-card ' + variant"`
3. **Tailwind plugin defines styles** for `.txb-card--hover`
4. **Result**: Card gets additional hover styling

### TxbCardListItemComponent

Structured list item for displaying data rows.

#### Basic Usage

```typescript
import { TxbCardListItemComponent } from '@trexis/ui-sdk-molecules/card-list-item';

@Component({
  imports: [TxbCardListItemComponent],
  template: `
    <txb-card-list-item
      [title]="account.name"
      [subtitle]="account.number"
      [amount]="account.balance | currency"
      [rightSubtle]="'Available Balance'">
    </txb-card-list-item>
  `
})
```

#### Properties

```typescript
@Input() title: string = '';             // Primary title
@Input() subtitle: string = '';          // Secondary subtitle
@Input() amount: string = '';            // Amount/value display
@Input() rightSubtle: string = '';       // Right-aligned subtitle
```

## 🔶 Organisms

### TxbAppShellComponent

Complete application layout with header, sidebar, and main content areas.

#### Basic Usage

```typescript
import { TxbAppShellComponent } from '@trexis/ui-sdk-organisms/app-shell';

@Component({
  imports: [TxbAppShellComponent, RouterOutlet],
  template: `
    <txb-app-shell>
      <!-- Header slot -->
      <ng-container txbShellHeader>
        <txb-topbar brandName="My App"></txb-topbar>
      </ng-container>

      <!-- Sidebar slot -->
      <ng-container txbShellSidebar>
        <nav><!-- Navigation content --></nav>
      </ng-container>

      <!-- Main content slot -->
      <div txbShellMain>
        <router-outlet></router-outlet>
      </div>
    </txb-app-shell>
  `
})
```

#### Content Projection Slots

```html
[txbShellHeader]       <!-- Header content -->
[txbShellSidebar]      <!-- Sidebar content -->
[txbShellMain]         <!-- Main content -->
```

#### CSS Structure

```css
.txb-shell             /* Main shell container */
.txb-shell__header     /* Sticky header */
.txb-shell__body       /* Body grid layout */
.txb-shell__sidebar    /* Sidebar rail */
.txb-shell__main       /* Scrollable main area */
.txb-shell__container  /* Centered content container */
```

### TxbTopbarComponent

Navigation header with logo, menu items, and actions.

#### Basic Usage

```typescript
import { TxbTopbarComponent } from '@trexis/ui-sdk-organisms/topbar';

@Component({
  imports: [TxbTopbarComponent],
  template: `
    <txb-topbar
      [brandName]="'My Application'"
      [variant]="'brand'"
      [navItems]="navigationItems"
      (navSelected)="onNavigation($event)">
      
      <!-- Additional actions slot -->
      <button class="txb-icon-btn">
        <i class="pi pi-user"></i>
      </button>
    </txb-topbar>
  `
})
export class HeaderComponent {
  navigationItems = [
    { label: 'Dashboard', icon: 'pi-th-large', to: '/dashboard' },
    { label: 'Accounts', icon: 'pi-wallet', to: '/accounts' },
    { label: 'Reports', icon: 'pi-chart-bar', to: '/reports' }
  ];
}
```

#### Properties

```typescript
@Input() brandName: string = 'treXis';   // Brand name display
@Input() variant: 'brand' | 'surface' = 'brand';  // Visual variant
@Input() navItems: TxbNavItem[] = [];    // Navigation items
@Output() navSelected = new EventEmitter<TxbNavItem>();
```

### TxbCardListComponent

Complete list display with cards and items.

#### Basic Usage

```typescript
import { TxbCardListComponent } from '@trexis/ui-sdk-organisms/card-list';

@Component({
  imports: [TxbCardListComponent],
  template: `
    <txb-card-list [items]="accountItems"></txb-card-list>
  `
})
export class AccountsComponent {
  accountItems = [
    {
      title: 'Business Checking',
      subtitle: '...1234',
      amount: '$12,890.22',
      rightSubtle: 'Available Balance'
    },
    {
      title: 'Business Savings', 
      subtitle: '...7788',
      amount: '$512,345.00',
      rightSubtle: 'Available Balance'
    }
  ];
}
```

### TxbSectionHeaderComponent

Page section header with title and action slots.

#### Basic Usage

```typescript
import { TxbSectionHeaderComponent } from '@trexis/ui-sdk-organisms/section-header';

@Component({
  imports: [TxbSectionHeaderComponent],
  template: `
    <txb-section-header title="Accounts">
      <!-- Actions slot -->
      <div class="flex items-center gap-2">
        <txb-pill [active]="filter === 'all'">All</txb-pill>
        <txb-pill [active]="filter === 'active'">Active</txb-pill>
        
        <txb-icon-button 
          [active]="view === 'list'"
          icon="pi pi-bars">
        </txb-icon-button>
      </div>
    </txb-section-header>
  `
})
```

## 🎨 Styling Examples

### Custom Component Styling

Override component styles using CSS variables:

```css
/* Custom card variant */
.my-special-card {
  --ds-card-bg: var(--ds-brand-50);
  --ds-card-border: var(--ds-brand-200);
  --ds-card-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
```

### Theme-Aware Components

Create components that adapt to themes:

```typescript
@Component({
  template: `
    <div class="tenant-component">
      <h2 class="tenant-component__title">{{title}}</h2>
      <p class="tenant-component__content">{{content}}</p>
    </div>
  `
  // NO styles - handled by Tailwind plugin
})
```

**Corresponding Tailwind Plugin:**
```typescript
// tailwind/plugins/tenant-component.ts
import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    '.tenant-component': {
      background: 'var(--ds-surface-0)',       /* Tenant surface */
      border: '1px solid var(--ds-gray-200)',  /* Tenant border */
      borderRadius: 'var(--ds-radius-lg)',     /* Design system radius */
      padding: 'var(--ds-space-md)'            /* Design system spacing */
    },
    
    '.tenant-component__title': {
      color: 'var(--ds-text-primary)',         /* Tenant text color */
      fontSize: 'var(--ds-font-h3-size)',      /* Design system typography */
      fontWeight: 'var(--ds-font-h3-weight)',
      marginBottom: 'var(--ds-space-sm)'
    },
    
    '.tenant-component__content': {
      color: 'var(--ds-text-secondary)',       /* Tenant muted text */
      fontSize: 'var(--ds-font-body-size)'
    }
  });
});
```

**Multi-tenant results:**
- **Tenant A**: Blue accents with custom fonts and spacing
- **Tenant B**: Purple accents with custom fonts and spacing  
- **Tenant C**: Green accents with custom fonts and spacing

## 🚀 Advanced Patterns

### Composite Components

Combine multiple UI SDK components:

```html
<txb-card variant="txb-card--hover">
  <div class="txb-card__header">
    <txb-section-header title="Account Details">
      <div class="txb-pill-group">
        <txb-pill [active]="tab === 'overview'">Overview</txb-pill>
        <txb-pill [active]="tab === 'transactions'">Transactions</txb-pill>
      </div>
    </txb-section-header>
  </div>
  
  <div class="txb-card__body">
    <txb-card-list [items]="transactions"></txb-card-list>
  </div>
</txb-card>
```

### Responsive Components

Use CSS variables for responsive behavior:

```css
.my-responsive-component {
  --columns: 1;
  --gap: var(--ds-space-sm);
  
  display: grid;
  grid-template-columns: repeat(var(--columns), 1fr);
  gap: var(--gap);
}

@media (min-width: 768px) {
  .my-responsive-component {
    --columns: 2;
    --gap: var(--ds-space-md);
  }
}

@media (min-width: 1024px) {
  .my-responsive-component {
    --columns: 3;
    --gap: var(--ds-space-lg);
  }
}
```

### Dynamic Theming

Create components that respond to theme changes:

```typescript
@Component({
  template: `
    <div class="dynamic-component" [attr.data-theme]="currentTheme">
      <h2>Theme: {{currentTheme}}</h2>
      <div class="color-preview" 
           [style.background]="brandColor">
        Brand Color
      </div>
    </div>
  `
})
export class DynamicComponent implements OnInit {
  currentTheme = '';
  brandColor = '';

  ngOnInit() {
    // Read current theme from CSS variables
    const root = document.documentElement;
    this.currentTheme = root.getAttribute('data-theme') || 'treXis';
    this.brandColor = getComputedStyle(root).getPropertyValue('--ds-brand-500');
  }
}
```

## 🔧 Integration Patterns

### PrimeNG Component Wrapping

The UI SDK wraps PrimeNG components with `txb-` conventions and theme integration:

#### **Pattern: Wrapping PrimeNG Components**

```typescript
// Example: TxbButtonComponent wrapping PrimeNG Button
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'txb-button',
  standalone: true,
  imports: [ButtonModule],
  template: `
    <p-button 
      [label]="label"
      [icon]="icon"
      [disabled]="disabled"
      [size]="size"
      [severity]="severity"
      [class]="'txb-button ' + variant"
      (onClick)="clicked.emit($event)">
    </p-button>
  `
  // NO styles - PrimeNG styling handled by definePreset in theme
})
export class TxbButtonComponent {
  @Input() label: string = '';
  @Input() icon: string = '';
  @Input() disabled: boolean = false;
  @Input() size: 'small' | 'large' | undefined = undefined;
  @Input() severity: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' = 'primary';
  @Input() variant: string = '';
  @Output() clicked = new EventEmitter<Event>();
}
```

**Styling comes from PrimeNG preset:**
```typescript
// In theme package: libs/ui-theme-tenant/src/lib/theme.ts
export const tenantPreset = definePreset({ preset: 'lara' }, {
  components: {
    button: {
      background: 'var(--ds-brand-500)',           // Tenant brand color
      hoverBackground: 'var(--ds-brand-600)',      // Tenant hover color
      color: 'var(--ds-text-inverse)',             // Tenant text color
      root: {
        borderRadius: 'var(--ds-radius-lg)',       // Design system radius
        fontFamily: 'var(--ds-font-family)'       // Tenant font
      }
    }
  }
});
```

#### **Pattern: Card Wrapping PrimeNG Card**

```typescript
// molecules/card/txb-card.component.ts
import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'txb-card',
  standalone: true,
  imports: [CardModule],
  template: `
    <p-card [class]="'txb-card ' + variant">
      <ng-content></ng-content>
    </p-card>
  `
  // NO styles - PrimeNG styling handled by definePreset in theme
})
export class TxbCardComponent {
  @Input() variant: string = '';
}
```

**Styling comes from PrimeNG preset:**
```typescript
// In theme package: libs/ui-theme-tenant/src/lib/theme.ts
export const tenantPreset = definePreset({ preset: 'lara' }, {
  components: {
    card: {
      root: {
        background: 'var(--ds-card-bg)',           // Tenant surface
        borderColor: 'var(--ds-card-border)',      // Tenant border
        borderRadius: 'var(--ds-radius-lg)',       // Design system radius
        boxShadow: 'var(--ds-card-shadow)',        // Tenant shadow
        color: 'var(--ds-text-primary)'            // Tenant text
      }
    }
  }
});
```

#### **Benefits of PrimeNG Wrapping**

- **✅ Consistent Naming**: All components use `txb-*` selectors
- **✅ Theme Integration**: PrimeNG components inherit theme variables
- **✅ Custom Styling**: Add `txb-*` CSS classes for additional styling
- **✅ API Simplification**: Expose only needed PrimeNG properties
- **✅ Future-Proofing**: Can swap PrimeNG for other libraries if needed

#### **Theme Variable Integration**

```css
/* PrimeNG components read CSS variables set by themes */
.p-button {
  background: var(--p-button-primary-background);  /* Set by txb wrapper */
  border-color: var(--p-button-primary-border-color);
  color: var(--p-button-primary-color);
}

/* Our txb wrapper sets PrimeNG variables from design tokens */
.txb-button {
  --p-button-primary-background: var(--ds-brand-500);
  --p-button-primary-border-color: var(--ds-brand-600);
  --p-button-primary-color: var(--ds-text-inverse);
}
```

### Microfrontend Integration

Use UI SDK components in microfrontends:

```typescript
// Header MFE
@Component({
  selector: 'mfe-header',
  imports: [TxbTopbarComponent, TxbBrandLogoComponent],
  template: `
    <txb-topbar [brandName]="brandName">
      <txb-brand-logo variant="header"></txb-brand-logo>
    </txb-topbar>
  `
})
export class HeaderMfeComponent {}

// Host application
@Component({
  template: `
    <txb-app-shell>
      <ng-container txbShellHeader>
        <mfe-header></mfe-header>
      </ng-container>
      <!-- ... -->
    </txb-app-shell>
  `
})
```

### Form Integration

Combine with PrimeNG form components:

```html
<txb-card>
  <div class="txb-card__header">
    <txb-section-header title="Account Settings"></txb-section-header>
  </div>
  
  <div class="txb-card__body">
    <form class="space-y-4">
      <div class="field">
        <label for="accountName">Account Name</label>
        <input pInputText id="accountName" class="w-full" />
      </div>
      
      <div class="field">
        <label>Account Type</label>
        <div class="txb-pill-group">
          <txb-pill [active]="type === 'checking'">Checking</txb-pill>
          <txb-pill [active]="type === 'savings'">Savings</txb-pill>
        </div>
      </div>
    </form>
  </div>
</txb-card>
```

## 🎨 Styling Patterns

### Component Customization

Override component styles while maintaining theme compatibility:

```css
/* Custom card variant - tenant-agnostic */
.account-summary-card {
  /* Use existing component as base */
  @apply txb-card;
  
  /* Override with tenant-aware properties */
  --ds-card-bg: var(--ds-brand-50);        /* Tenant light background */
  --ds-card-border: var(--ds-brand-200);   /* Tenant light border */
  
  /* Add custom styling */
  position: relative;
  overflow: hidden;
}

.account-summary-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  /* Tenant brand gradient - adapts to any tenant colors */
  background: linear-gradient(90deg, var(--ds-brand-500), var(--ds-accent-500));
}

/* Multi-tenant results:
   Tenant A: Blue to light blue gradient
   Tenant B: Purple to light purple gradient
   Tenant C: Green to light green gradient */
```

### Layout Patterns

Use shell and spacing tokens for consistent layouts:

```css
.page-layout {
  /* Use shell container pattern */
  max-width: var(--rail-max, 1080px);
  margin: 0 auto;
  padding: var(--ds-space-md);
  gap: var(--ds-space-lg);
}

.section-spacing {
  margin-bottom: var(--ds-space-xl);
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--ds-space-md);
}
```

## 🏢 Multi-Tenant Usage

### Tenant-Agnostic Components

All UI SDK components work seamlessly across different tenant brands:

```typescript
// Same component code works for all tenants
@Component({
  imports: [TxbCardComponent, TxbPillComponent],
  template: `
    <txb-card variant="txb-card--hover">
      <div class="txb-card__header">
        <h3>Account Summary</h3>
        <txb-pill [active]="status === 'active'">Active</txb-pill>
      </div>
      <div class="txb-card__body">
        Balance: {{ balance | currency }}
      </div>
    </txb-card>
  `
})
export class AccountSummaryComponent {
  // Same logic for all tenants
}
```

**Result for different tenants:**
- **Tenant A**: Blue card with blue active pill (`--ds-brand-500: #1a365d`)
- **Tenant B**: Purple card with purple active pill (`--ds-brand-500: #553c9a`)
- **Tenant C**: Green card with green active pill (`--ds-brand-500: #16a085`)

### Theme-Aware Component Development

Create components that automatically adapt to any tenant theme:

```typescript
@Component({
  template: `
    <div class="tenant-dashboard">
      <h1 class="tenant-dashboard__title">{{tenantName}} Dashboard</h1>
      <div class="tenant-dashboard__content">
        <txb-card-list [items]="data"></txb-card-list>
      </div>
    </div>
  `
  // NO styles - handled by Tailwind plugin
})
export class TenantDashboardComponent {
  @Input() tenantName: string = '';
  @Input() data: any[] = [];
}
```

**Corresponding Tailwind Plugin:**
```typescript
// tailwind/plugins/tenant-dashboard.ts
import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    '.tenant-dashboard': {
      background: 'var(--ds-surface-50)',     /* Tenant background */
      padding: 'var(--ds-space-lg)'
    },
    
    '.tenant-dashboard__title': {
      color: 'var(--ds-brand-500)',           /* Tenant brand color */
      fontSize: 'var(--ds-font-h1-size)',
      fontWeight: 'var(--ds-font-h1-weight)',
      marginBottom: 'var(--ds-space-md)'
    },
    
    '.tenant-dashboard__content': {
      background: 'var(--ds-surface-0)',      /* Tenant surface */
      border: '1px solid var(--ds-gray-200)',
      borderRadius: 'var(--ds-radius-lg)',
      padding: 'var(--ds-space-md)'
    }
  });
});
```

## 🧪 Testing Patterns

### Component Testing

Test UI SDK components in your applications:

```typescript
describe('AccountsComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        TxbCardComponent,
        TxbCardListComponent,
        TxbSectionHeaderComponent
      ]
    });
  });

  it('should render account cards', () => {
    const fixture = TestBed.createComponent(AccountsComponent);
    fixture.detectChanges();
    
    const cards = fixture.nativeElement.querySelectorAll('.txb-card');
    expect(cards.length).toBeGreaterThan(0);
  });

  it('should apply theme colors', () => {
    // Set tenant theme variables
    document.documentElement.style.setProperty('--ds-brand-500', '#1a365d');
    
    const fixture = TestBed.createComponent(AccountsComponent);
    fixture.detectChanges();
    
    const element = fixture.nativeElement.querySelector('.txb-topbar--brand');
    const styles = getComputedStyle(element);
    expect(styles.backgroundColor).toContain('26, 54, 93'); // RGB of #1a365d
  });
});
```

### Theme Testing

Test theme switching functionality:

```typescript
describe('Theme Switching', () => {
  it('should switch from Tenant A to Tenant B theme', async () => {
    const themeSwitcher = TestBed.inject(ThemeSwitcherService);
    
    // Start with Tenant A
    await themeSwitcher.setTheme('tenant-a');
    expect(getComputedStyle(document.documentElement)
      .getPropertyValue('--ds-brand-500')).toBe('#1a365d');
    
    // Switch to Tenant B
    await themeSwitcher.setTheme('tenant-b');
    expect(getComputedStyle(document.documentElement)
      .getPropertyValue('--ds-brand-500')).toBe('#553c9a');
  });
});
```

## 🔧 Troubleshooting

### Common Issues

#### Theme Variables Not Applied

**Problem**: Components show default styling instead of theme colors.

**Solution**: Ensure styles injector is added to app root:

```typescript
@Component({
  template: `
    <treXis-ui-sdk-styles />  <!-- Must be present -->
    <router-outlet />
  `
})
export class AppComponent {}
```

#### CSS Classes Not Found

**Problem**: Tailwind classes not available.

**Solution**: Ensure UI SDK is built and CSS is generated:

```bash
nx build ui-sdk
# or
cd libs/ui/ui-sdk && npm run tw:build
```

#### Component Styling Conflicts

**Problem**: Component styles conflict with application styles.

**Solution**: Use CSS variables and BEM naming:

```css
/* ✅ Use CSS variables */
.my-component {
  color: var(--ds-text-primary);
}

/* ✅ Use BEM naming */
.my-app__header {
  /* Won't conflict with .txb-header */
}
```

### Performance Issues

#### Large Bundle Size

**Solution**: Use specific imports instead of barrel imports:

```typescript
// ✅ Specific import
import { TxbCardComponent } from '@trexis/ui-sdk-molecules/card';

// ❌ Barrel import (larger bundle)
import { TxbCardComponent } from '@treXis/ui-sdk';
```

#### Slow Theme Switching

**Solution**: Ensure CSS variables are used instead of class-based theming:

```css
/* ✅ Fast CSS variable theming */
.component {
  background: var(--ds-brand-500);
}

/* ❌ Slow class-based theming */
.theme-treXis .component {
  background: #0A2E3C;
}
.theme-zifi .component {
  background: #131335;
}
```

## 📚 Additional Resources

- **[Architecture Guide](./ARCHITECTURE.md)** - System architecture overview
- **[BEM Conventions](./BEM-CONVENTIONS.md)** - CSS naming standards
- **[Token System](./TOKEN-SYSTEM.md)** - CSS variable documentation
- **[Atomic Design](./ATOMIC-DESIGN.md)** - Component hierarchy principles
