# TXB Design System Token System

## 🎯 Overview

The **TXB Design System** uses a comprehensive **CSS Custom Properties** (CSS Variables) system that enables instant theme switching, consistent design, and maintainable styling across all components.

## 🏷️ Naming Conventions

### TXB Prefix System

All UI SDK classes and components use the **`txb-`** prefix:

#### **What is TXB?**
- **`txb-`** = **treXis Design System prefix**
- **Purpose**: Namespace for all treXis Design System components and utilities
- **Prevents conflicts**: Avoids collisions with host application styles and other design systems

#### **Where TXB is Used:**
```typescript
// Angular component selectors
<txb-card>              // TxbCardComponent
<txb-pill>              // TxbPillComponent
<txb-app-shell>         // TxbAppShellComponent

// CSS class names
.txb-card               // Component styles
.txb-pill               // Component styles
.txb-shell              // Layout styles

// Tailwind utilities
.txb-card--hover        // Component modifiers
.txb-pill--active       // State modifiers
```

### CSS Token Naming Convention

All design tokens follow a consistent naming pattern:

```css
--ds-{category}-{property}-{variant}
```

Where:
- **`ds`** = Design System prefix
- **`category`** = Token category (brand, surface, text, etc.)
- **`property`** = Specific property (color, size, shadow, etc.)
- **`variant`** = Variation or scale (50, 100, 500, sm, lg, etc.)

## 📊 Token Categories

### 1. Brand Tokens

Primary brand identity colors:

```css
/* Brand color scale (50-950) */
--ds-brand-50      /* Lightest brand tint */
--ds-brand-100     /* Very light brand */
--ds-brand-200     /* Light brand */
--ds-brand-300     /* Medium light brand */
--ds-brand-400     /* Medium brand */
--ds-brand-500     /* Primary brand color */
--ds-brand-600     /* Medium dark brand */
--ds-brand-700     /* Dark brand */
--ds-brand-800     /* Very dark brand */
--ds-brand-900     /* Darkest brand */
--ds-brand-950     /* Darkest brand tint */
```

**Usage Examples:**
```css
.txb-topbar--brand {
  background: var(--ds-brand-500);
  color: var(--ds-text-inverse);
}

.txb-button--primary {
  background: var(--ds-brand-500);
  border-color: var(--ds-brand-600);
}
```

### 2. Surface Tokens

Background and surface colors:

```css
--ds-surface-0         /* Primary surface (usually white) */
--ds-surface-50        /* Light background */
--ds-surface-100       /* Very light gray */
--ds-surface-200       /* Light gray */
--ds-surface-300       /* Medium light gray */
--ds-surface-400       /* Medium gray */
--ds-surface-500       /* Medium gray */
--ds-surface-600       /* Medium dark gray */
--ds-surface-700       /* Dark gray */
--ds-surface-800       /* Very dark gray */
--ds-surface-900       /* Darkest gray */
--ds-surface-950       /* Near black */
```

**Usage Examples:**
```css
.txb-shell {
  background: var(--ds-surface-50);
}

.txb-card {
  background: var(--ds-surface-0);
  border-color: var(--ds-surface-200);
}
```

### 3. Text Tokens

Typography and text colors:

```css
/* Text colors */
--ds-text-primary      /* Primary text color */
--ds-text-secondary    /* Muted/secondary text */
--ds-text-inverse      /* Inverse text (usually white) */
--ds-text-disabled     /* Disabled text color */

/* Typography scales */
--ds-font-family       /* Primary font family */
--ds-font-h1-size      /* H1 font size */
--ds-font-h1-weight    /* H1 font weight */
--ds-font-h2-size      /* H2 font size */
--ds-font-h2-weight    /* H2 font weight */
--ds-font-body-size    /* Body font size */
--ds-font-body-weight  /* Body font weight */
--ds-font-caption-size /* Caption font size */
```

**Usage Examples:**
```css
.txb-card__title {
  color: var(--ds-text-primary);
  font-size: var(--ds-font-h3-size);
  font-weight: var(--ds-font-h3-weight);
}

.txb-card__subtitle {
  color: var(--ds-text-secondary);
  font-size: var(--ds-font-caption-size);
}
```

### 4. Gray Scale Tokens

Neutral colors for borders, backgrounds, and UI elements:

```css
--ds-gray-50           /* Lightest gray */
--ds-gray-100          /* Very light gray */
--ds-gray-200          /* Light gray (borders) */
--ds-gray-300          /* Medium light gray */
--ds-gray-400          /* Medium gray */
--ds-gray-500          /* Medium gray */
--ds-gray-600          /* Medium dark gray */
--ds-gray-700          /* Dark gray */
--ds-gray-800          /* Very dark gray */
--ds-gray-900          /* Darkest gray */
```

**Usage Examples:**
```css
.txb-card {
  border: 1px solid var(--ds-gray-200);
}

.txb-divider {
  background: var(--ds-gray-300);
}
```

### 5. Semantic Tokens

Status and semantic colors:

```css
/* Status colors */
--ds-success-50        /* Light success background */
--ds-success-600       /* Success color */
--ds-warning-50        /* Light warning background */
--ds-warning-600       /* Warning color */
--ds-error-50          /* Light error background */
--ds-error-600         /* Error color */
--ds-info-50           /* Light info background */
--ds-info-600          /* Info color */

/* Interactive tokens */
--ds-accent-500        /* Accent color for interactive elements */
--ds-accent-600        /* Darker accent variant */
--ds-link-color        /* Link color */
--ds-focus-ring        /* Focus ring color */
```

**Usage Examples:**
```css
.txb-alert--success {
  background: var(--ds-success-50);
  color: var(--ds-success-600);
  border-color: var(--ds-success-600);
}

.txb-pill--active {
  background: color-mix(in srgb, var(--ds-accent-500) 12%, white);
  border-color: var(--ds-accent-500);
}
```

### 6. Component Tokens

Specific component styling tokens:

```css
/* Card tokens */
--ds-card-bg           /* Card background */
--ds-card-border       /* Card border color */
--ds-card-shadow       /* Card shadow */
--ds-card-radius       /* Card border radius */

/* Button tokens */
--ds-button-bg         /* Button background */
--ds-button-text       /* Button text color */
--ds-button-border     /* Button border */
--ds-button-radius     /* Button border radius */

/* Input tokens */
--ds-input-bg          /* Input background */
--ds-input-border      /* Input border */
--ds-input-focus       /* Input focus border */
```

### 7. Layout Tokens

Spacing, sizing, and layout properties:

```css
/* Spacing scale */
--ds-space-xs          /* Extra small spacing */
--ds-space-sm          /* Small spacing */
--ds-space-md          /* Medium spacing */
--ds-space-lg          /* Large spacing */
--ds-space-xl          /* Extra large spacing */

/* Border radius scale */
--ds-radius-sm         /* Small radius */
--ds-radius-md         /* Medium radius */
--ds-radius-lg         /* Large radius */
--ds-radius-xl         /* Extra large radius */

/* Shadow scale */
--ds-shadow-sm         /* Small shadow */
--ds-shadow-md         /* Medium shadow */
--ds-shadow-lg         /* Large shadow */
--ds-shadow-xl         /* Extra large shadow */
```

### 8. Logo & Asset Tokens

Brand assets and logos:

```css
/* Logo tokens */
--ds-logo-header       /* Header logo image */
--ds-logo-header-w     /* Header logo width */
--ds-logo-header-h     /* Header logo height */
--ds-logo-mark         /* Logo mark/icon */
--ds-logo-mark-w       /* Logo mark width */
--ds-logo-mark-h       /* Logo mark height */

/* Dark mode variants */
--ds-logo-header-dark  /* Dark mode header logo */
--ds-logo-mark-dark    /* Dark mode logo mark */
```

## 🎨 Theme Integration

### Theme Definition

Themes define all token values:

```typescript
// libs/ui/ui-theme-zifi/src/lib/theme.ts
export const zifiCssVars = {
  // Brand tokens
  '--ds-brand-500': '#131335',
  '--ds-brand-600': '#10102C',
  
  // Accent tokens
  '--ds-accent-500': '#666799',
  '--ds-accent-600': '#131335',
  
  // Surface tokens
  '--ds-surface-0': '#FFFFFF',
  '--ds-gray-100': '#F1F5F9',
  '--ds-gray-200': '#E2E8F0',
  
  // Component tokens
  '--ds-card-bg': '#FFFFFF',
  '--ds-card-border': '#E2E8F0',
  '--ds-card-shadow': '0 1px 2px rgba(2,6,23,0.06)',
  
  // Logo tokens
  '--ds-logo-header': dataUrl(ZIFI_HEADER_SVG),
  '--ds-logo-header-w': '110px',
  '--ds-logo-header-h': '28px'
};
```

### Runtime Theme Switching

Themes can be switched at runtime:

```typescript
// Theme service applies CSS variables to :root
document.documentElement.style.setProperty('--ds-brand-500', '#131335');
document.documentElement.style.setProperty('--ds-accent-500', '#666799');
```

## 🔧 Token Usage Patterns

### 1. Direct Token Usage

Use tokens directly in component styles:

```css
.txb-component {
  background: var(--ds-surface-0);
  color: var(--ds-text-primary);
  border: 1px solid var(--ds-gray-200);
}
```

### 2. Token Composition

Combine tokens for complex styles:

```css
.txb-button--primary {
  background: var(--ds-brand-500);
  color: var(--ds-text-inverse);
  border: 1px solid var(--ds-brand-600);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ds-brand-500) 20%, transparent);
}
```

### 3. Fallback Values

Provide fallbacks for critical tokens:

```css
.txb-component {
  /* Fallback for essential properties */
  background: var(--ds-surface-0, #ffffff);
  color: var(--ds-text-primary, #111827);
  
  /* No fallback for theme-specific properties */
  border-color: var(--ds-accent-500);
}
```

## 🎯 Best Practices

### 1. Token Selection

Choose the most semantic token:

```css
/* ✅ Semantic token usage */
.txb-error-message {
  color: var(--ds-error-600);
  background: var(--ds-error-50);
}

/* ❌ Generic token usage */
.txb-error-message {
  color: var(--ds-red-600);
  background: var(--ds-red-50);
}
```

### 2. Consistency

Use the same tokens for similar purposes:

```css
/* ✅ Consistent border usage */
.txb-card,
.txb-input,
.txb-modal {
  border: 1px solid var(--ds-gray-200);
}
```

### 3. Performance

Minimize token usage in hot paths:

```css
/* ✅ Efficient token usage */
.txb-component {
  --local-bg: var(--ds-surface-0);
  background: var(--local-bg);
}

.txb-component:hover {
  background: color-mix(in srgb, var(--local-bg) 95%, var(--ds-gray-900));
}
```

## 🔍 Debugging Tokens

### Browser DevTools

Inspect token values in browser:

```javascript
// Check computed token values
getComputedStyle(document.documentElement).getPropertyValue('--ds-brand-500');

// Set token values for testing
document.documentElement.style.setProperty('--ds-brand-500', '#ff0000');
```

### Token Validation

Validate that all required tokens are defined:

```typescript
const requiredTokens = [
  '--ds-brand-500',
  '--ds-accent-500',
  '--ds-surface-0',
  '--ds-text-primary'
];

requiredTokens.forEach(token => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token);
  if (!value) {
    console.warn(`Missing token: ${token}`);
  }
});
```

## 📚 Token Reference

### Complete Token List

See the theme files for complete token definitions:

- **[treXis Theme](../../../ui/ui-theme-trexis/src/lib/theme.ts)** - treXis brand tokens
- **[Zifi Theme](../../../ui/ui-theme-zifi/src/lib/theme.ts)** - Zifi brand tokens
- **[Base Tokens](../styles/txb-globals.css)** - Fallback token values

### Migration Guide

When updating tokens:

1. **Add new tokens** to all theme files
2. **Update component CSS** to use new tokens
3. **Test theme switching** across all brands
4. **Document new tokens** in this file
5. **Provide migration guide** for breaking changes
