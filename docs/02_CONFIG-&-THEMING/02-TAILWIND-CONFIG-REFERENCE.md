# Tailwind Configuration Reference

This document provides complete reference for the UI-SDK's Tailwind configuration, including color mapping, content paths, and safelist patterns.

## 🎯 Overview

The UI-SDK uses **pure Tailwind CSS utilities** with **theme-driven CSS variables** instead of custom plugins. This approach provides:

- **Dynamic theming** via CSS variables
- **Zero custom utility classes** (no `.txb-*` classes)
- **MFE compatibility** via content paths and safelist
- **Theme switching** without CSS regeneration

## ⚙️ Complete Configuration

### Full tailwind.config.ts

```typescript
// libs/ui/ui-sdk/tailwind.config.ts
import type { Config } from 'tailwindcss';

const mapScale = (keys: string[], prefix: string) =>
  Object.fromEntries(keys.map(k => [k, `var(--${prefix}-${k})`]));

const shades = ['50','100','200','300','400','500','600','700','800','900','950'];

export default {
  content: [
    './src/**/*.{html,ts,css}',
    // ✅ CRITICAL: Include MFE paths to prevent purging
    '../../apps/ui-header/src/**/*.{html,ts}',
    '../../apps/ui-sidebar/src/**/*.{html,ts}',
    '../../apps/small-business-banking/src/**/*.{html,ts}',
  ],
  darkMode: ['class', '.app-dark'],
  theme: {
    screens: { 
      sm:'640px', md:'768px', lg:'1024px', xl:'1280px','2xl':'1536px' 
    },
    extend: {
      fontFamily: {
        sans: ['var(--ds-font-family)','system-ui','sans-serif'],
      },
      colors: {
        // Brand colors (primary brand identity)
        brand: mapScale(shades, 'ds-brand'),
        
        // Gray scale (neutral colors)
        gray: mapScale(shades, 'ds-gray'),
        
        // Accent colors (interactive elements) with fallbacks
        accent: {
          50:  'var(--ds-accent-50,  var(--ds-brand-50))',
          100: 'var(--ds-accent-100, var(--ds-brand-100))',
          200: 'var(--ds-accent-200, var(--ds-brand-200))',
          300: 'var(--ds-accent-300, var(--ds-brand-300))',
          400: 'var(--ds-accent-400, var(--ds-brand-400))',
          500: 'var(--ds-accent-500)',
          600: 'var(--ds-accent-600)',
          700: 'var(--ds-accent-700, var(--ds-brand-700))',
          800: 'var(--ds-accent-800, var(--ds-brand-800))',
          900: 'var(--ds-accent-900, var(--ds-brand-900))',
          950: 'var(--ds-accent-950, var(--ds-brand-950))',
        },
        
        // Status colors
        success: { 50:'var(--ds-success-50)', 600:'var(--ds-success-600)' },
        warning: { 50:'var(--ds-warning-50)', 600:'var(--ds-warning-600)' },
        error:   { 50:'var(--ds-error-50)',   600:'var(--ds-error-600)' },
        info:    { 50:'var(--ds-info-50)',    600:'var(--ds-info-600)' },
        
        // Surface colors (backgrounds)
        surface: {
          0:  'var(--ds-surface-0)',
          50: 'var(--ds-app-background, #F5F5F5)',
          100:'var(--ds-gray-100)',
          200:'var(--ds-gray-200)',
          300:'var(--ds-gray-300)',
          400:'var(--ds-gray-400)',
          500:'var(--ds-gray-500)',
          600:'var(--ds-gray-600)',
          700:'var(--ds-gray-700)',
          800:'var(--ds-gray-800)',
          900:'var(--ds-gray-900)',
        },
        
        // Text colors
        text: {
          primary:   'var(--ds-text-primary)',
          secondary: 'var(--ds-text-secondary)',
          inverse:   'var(--ds-text-inverse)',
        },
        
        // Standard colors
        white:'#ffffff', 
        black:'#101828', 
        transparent:'transparent', 
        current:'currentColor'
      },
      borderRadius: {
        md: 'var(--ds-radius-md, 12px)',
        lg: 'var(--ds-radius-lg, 16px)'
      },
      boxShadow: {
        sm: 'var(--ds-shadow-sm, 0 1px 2px rgba(0,0,0,.05))',
        md: 'var(--ds-shadow-md, 0 4px 10px rgba(0,0,0,.08))',
        'focus-ring': 'var(--ds-focus-ring-shadow, 0 0 0 2px rgba(10,46,60,0.2))'
      }
    }
  },
  plugins: [], // No custom plugins - pure Tailwind only
  corePlugins: { preflight: false },
  safelist: [
    // Color patterns - prevent purging of theme colors
    { pattern: /^bg-(brand|gray)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^text-(brand|gray)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^text-accent-(50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^border-(brand|gray|accent)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
    { pattern: /^bg-surface-(0|50|100|200|300|400|500|600|700|800|900)$/ },
    { pattern: /^border-surface-(0|50|100|200|300|400|500|600|700|800|900)$/ },
    { pattern: /^text-text-(primary|secondary|inverse)$/ },
    
    // Focus and interaction states
    'ring-2','ring-inset','ring-offset-2',
    'focus-visible:ring-2','focus-visible:ring-inset','focus-visible:ring-offset-2',
    'ring-brand-500','focus-visible:ring-brand-500',
    
    // Layout utilities
    'flex','inline-flex','items-center','justify-between','justify-center','text-right',
    'grid','grid-cols-1','sm:grid-cols-2','grid-rows-[72px_auto]',
    'gap-1','gap-1.5','gap-2','gap-3','gap-4','gap-[5px]','gap-[15px]',
    
    // Spacing utilities
    'p-4','p-5','px-3','px-4','py-1','py-2','py-3','mb-4',
    'px-[25.5px]','py-[7px]',
    
    // Sizing utilities
    'h-11','h-14','h-9','h-[72px]','h-[29px]','w-9',
    'w-6','h-6','w-5','h-5','w-4','h-4','w-[25px]','h-[25px]',
    'w-full','max-w-screen-2xl','mx-auto',
    
    // Border radius
    'rounded','rounded-lg','rounded-full','rounded-[23px]',
    
    // Typography
    'text-xs','text-sm','text-base','text-lg','text-3xl',
    'font-bold','font-medium','tracking-tight','tracking-[0.18px]',
    'uppercase','leading-normal','select-none',
    
    // Position utilities
    'sticky','top-0','top-11','relative','absolute','inset-0',
    'translate-x-[16%]','translate-y-[12%]','top-0','left-0',
    
    // Visual effects
    'shadow-sm','shadow','shadow-md','hover:shadow-md',
    'transition','transition-opacity','transition-colors','duration-200',
    'hover:opacity-80','hover:opacity-70','opacity-80',
    'hover:bg-gray-100/70',
    
    // Flexbox and grid utilities
    'shrink-0','min-w-0','truncate',
    
    // Focus utilities
    'focus:outline-none','focus-visible:ring-2','focus-visible:ring-offset-2',
    
    // Status color combinations
    'bg-info-50','border-info-600','text-info-600','focus-visible:ring-info-600',
    'bg-success-50','border-success-600','text-success-600','focus-visible:ring-success-600',
    'bg-warning-50','border-warning-600','text-warning-600','focus-visible:ring-warning-600',
    'bg-error-50','border-error-600','text-error-600','focus-visible:ring-error-600'
  ]
} satisfies Config;
```

## 🎨 Color System

### Brand Colors

Maps to `--ds-brand-*` CSS variables:

```typescript
brand: {
  50:  'var(--ds-brand-50)',   // Lightest brand tint
  100: 'var(--ds-brand-100)',
  200: 'var(--ds-brand-200)',
  300: 'var(--ds-brand-300)',
  400: 'var(--ds-brand-400)',
  500: 'var(--ds-brand-500)',  // Primary brand color
  600: 'var(--ds-brand-600)',
  700: 'var(--ds-brand-700)',
  800: 'var(--ds-brand-800)',
  900: 'var(--ds-brand-900)',
  950: 'var(--ds-brand-950)',  // Darkest brand shade
}
```

**Usage Examples:**
```html
<div class="bg-brand-500 text-white">Primary brand background</div>
<p class="text-brand-700">Dark brand text</p>
<button class="border border-brand-300 hover:bg-brand-50">Brand outline button</button>
```

### Accent Colors

Maps to `--ds-accent-*` CSS variables with brand fallbacks:

```typescript
accent: {
  50:  'var(--ds-accent-50,  var(--ds-brand-50))',   // Falls back to brand if accent not defined
  100: 'var(--ds-accent-100, var(--ds-brand-100))',
  // ...
  500: 'var(--ds-accent-500)',  // Primary accent (no fallback - must be defined)
  600: 'var(--ds-accent-600)',  // Primary accent hover (no fallback - must be defined)
  // ...
}
```

**Usage Examples:**
```html
<div class="bg-accent-500 text-white">Accent background</div>
<span class="text-accent-600">Active state text</span>
<div class="ring-2 ring-accent-500">Focus ring</div>
```

### Surface Colors

Maps to surface and gray variables:

```typescript
surface: {
  0:   'var(--ds-surface-0)',           // Pure white surface
  50:  'var(--ds-app-background)',      // App background (light gray)
  100: 'var(--ds-gray-100)',            // Light gray
  200: 'var(--ds-gray-200)',            // Border gray
  // ... continues with gray scale
}
```

**Usage Examples:**
```html
<div class="bg-surface-0">White card background</div>
<div class="bg-surface-50">App background</div>
<div class="border border-surface-200">Gray border</div>
```

### Text Colors

Semantic text colors:

```typescript
text: {
  primary:   'var(--ds-text-primary)',    // Main text color
  secondary: 'var(--ds-text-secondary)',  // Muted text color
  inverse:   'var(--ds-text-inverse)',    // Text on dark backgrounds
}
```

**Usage Examples:**
```html
<h1 class="text-text-primary">Main heading</h1>
<p class="text-text-secondary">Secondary text</p>
<div class="bg-brand-500 text-text-inverse">Dark background with light text</div>
```

## 📁 Content Paths

### Why Content Paths Matter

Tailwind scans files in `content` to determine which classes to include in the final CSS. **MFE templates must be included** or their classes will be purged.

```typescript
content: [
  './src/**/*.{html,ts,css}',           // UI-SDK sources
  '../../apps/ui-header/src/**/*.{html,ts}',      // Header MFE
  '../../apps/ui-sidebar/src/**/*.{html,ts}',     // Sidebar MFE  
  '../../apps/small-business-banking/src/**/*.{html,ts}', // Host app
]
```

### Adding New MFEs

When creating new MFEs, add their paths:

```typescript
content: [
  './src/**/*.{html,ts,css}',
  '../../apps/ui-header/src/**/*.{html,ts}',
  '../../apps/ui-sidebar/src/**/*.{html,ts}',
  '../../apps/small-business-banking/src/**/*.{html,ts}',
  '../../apps/new-mfe/src/**/*.{html,ts}', // ✅ Add new MFE
]
```

## 🛡️ Safelist Patterns

### Color Patterns

Prevents purging of theme color classes:

```typescript
// Background colors
{ pattern: /^bg-(brand|gray)-(50|100|200|300|400|500|600|700|800|900|950)$/ },

// Text colors  
{ pattern: /^text-(brand|gray)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
{ pattern: /^text-accent-(50|100|200|300|400|500|600|700|800|900|950)$/ },

// Border colors
{ pattern: /^border-(brand|gray|accent)-(50|100|200|300|400|500|600|700|800|900|950)$/ },

// Surface colors
{ pattern: /^bg-surface-(0|50|100|200|300|400|500|600|700|800|900)$/ },
{ pattern: /^border-surface-(0|50|100|200|300|400|500|600|700|800|900)$/ },

// Text semantic colors
{ pattern: /^text-text-(primary|secondary|inverse)$/ },
```

### Layout Patterns

Common layout utilities used across MFEs:

```typescript
// Flexbox
'flex','inline-flex','items-center','justify-between','justify-center',

// Grid
'grid','grid-cols-1','sm:grid-cols-2','grid-rows-[72px_auto]',

// Spacing
'gap-1','gap-1.5','gap-2','gap-3','gap-4','gap-[5px]','gap-[15px]',
'p-4','p-5','px-3','px-4','py-1','py-2','py-3','mb-4',

// Sizing
'w-full','max-w-screen-2xl','h-[29px]','w-[25px]','h-[25px]',
```

### Interactive States

Focus and hover utilities:

```typescript
// Focus rings
'ring-2','ring-inset','ring-offset-2',
'focus-visible:ring-2','focus-visible:ring-inset','focus-visible:ring-offset-2',
'ring-brand-500','focus-visible:ring-brand-500',

// Transitions
'transition','transition-opacity','transition-colors','duration-200',
'hover:opacity-80','hover:shadow-md',
```

### Adding Custom Safelist Items

For project-specific classes:

```typescript
safelist: [
  // ... existing patterns
  
  // ✅ Add custom patterns
  { pattern: /^custom-component-(sm|md|lg)$/ },
  'project-specific-class',
  'another-utility-class',
]
```

## 🔧 Helper Functions

### mapScale Function

Utility to map color scales to CSS variables:

```typescript
const mapScale = (keys: string[], prefix: string) =>
  Object.fromEntries(keys.map(k => [k, `var(--${prefix}-${k})`]));

// Usage
const shades = ['50','100','200','300','400','500','600','700','800','900','950'];
colors: {
  brand: mapScale(shades, 'ds-brand'), // Creates brand.50: 'var(--ds-brand-50)', etc.
  gray: mapScale(shades, 'ds-gray'),
}
```

### Color Scale Definition

Standard color scale used across the system:

```typescript
const shades = ['50','100','200','300','400','500','600','700','800','900','950'];

// Maps to:
// 50  - Lightest tint
// 100 - Very light
// 200 - Light
// 300 - Light medium  
// 400 - Medium light
// 500 - Base color (primary)
// 600 - Medium dark (hover states)
// 700 - Dark
// 800 - Very dark
// 900 - Darkest
// 950 - Deepest shade
```

## 🚀 Build Process

### CSS Generation

```bash
# Generate Tailwind CSS
cd libs/ui/ui-sdk
npx tailwindcss -i ./src/styles/tailwind.entry.css -o ./src/styles.generated.css --watch

# Or using npm script
npm run tw:build
```

### Production Build

```bash
# Build UI-SDK with optimized CSS
nx build ui-sdk

# Build host application
nx build small-business-banking
```

## 🔍 Debugging

### Check Generated Classes

Verify classes are included in generated CSS:

```bash
# Search for specific classes
grep "bg-brand-500" libs/ui/ui-sdk/src/styles.generated.css
grep "text-accent-600" libs/ui/ui-sdk/src/styles.generated.css

# Check file size
ls -lh libs/ui/ui-sdk/src/styles.generated.css
```

### Common Issues

1. **Classes missing in MFEs**: Add MFE paths to `content` array
2. **Theme colors not working**: Check CSS variable mapping in `colors`
3. **Large bundle size**: Review `safelist` for unnecessary patterns
4. **Build failures**: Ensure all arbitrary values are safelisted

## 📚 Related Documentation

- **[Tailwind + Theming Guide](../TAILWIND-THEMING-GUIDE.md)** - Complete theming integration
- **[Component Migration Guide](../COMPONENT-MIGRATION.md)** - Migrating from .txb-* classes
- **[CSS Variables Reference](./CSS-VARIABLES.md)** - All available design tokens
