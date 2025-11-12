# TXB Design System Architecture

## 🏗️ System Overview

The **treXis UI SDK** is the **TXB Design System** - a comprehensive component library built on **Atomic Design** principles with theme-driven styling and microfrontend support.

### What is TXB Design System?

**TXB** = **T**re**x**is Design System

- **🎨 Complete Design System**: Components, patterns, tokens, guidelines, and documentation
- **🧬 Atomic Design**: Organized as Atoms → Molecules → Organisms
- **🎯 Multi-tenant**: Same design system works across different tenant brands
- **🛡️ Namespace**: `txb-` prefix ensures CSS isolation and prevents conflicts
- **🔄 Theme-driven**: Instant brand switching via CSS variables
- **📦 Microfrontend-ready**: Works seamlessly across distributed applications

The TXB Design System provides a unified foundation that enables instant brand switching across multiple applications.

## 📁 Directory Structure

```
libs/ui/ui-sdk/src/
├── atoms/                    # 🔹 Indivisible UI elements
│   ├── brand-logo/          # Theme-aware brand logos
│   ├── icon-button/         # Interactive button atoms
│   └── pill/                # Filter/tag atoms
├── molecules/               # 🔸 Small combinations
│   ├── card/                # Content container molecules
│   └── card-list-item/      # List row molecules
├── organisms/               # 🔶 Complex compositions
│   ├── app-shell/           # Complete layout system
│   ├── card-list/           # Full list organisms
│   ├── section-header/      # Page section organisms
│   └── topbar/              # Navigation organisms
├── lib/                     # Utility components
│   └── styles-injector.component.ts
├── directives/              # Shared directives
├── styles/                  # Global CSS & design tokens
│   ├── txb-globals.css      # Base design tokens
│   └── icons.css            # Icon utilities
├── tailwind/                # Tailwind configuration
│   ├── plugins/             # Custom Tailwind plugins
│   └── treXis-plugins.ts    # Plugin aggregator
└── index.ts                 # Main entry point
```

## 🎨 Styling Architecture

### 1. TXB Namespace System

All treXis Design System components and styles use the **`txb-`** prefix for namespace isolation:

#### **Component Naming**
```typescript
// Angular component selectors
TxbCardComponent      → <txb-card>
TxbPillComponent      → <txb-pill>
TxbAppShellComponent  → <txb-app-shell>
```

#### **CSS Class Naming**
```css
/* BEM with txb- prefix */
.txb-card                 /* Block */
.txb-card__header         /* Element */
.txb-card--hover          /* Modifier */
.txb-card__header--large  /* Element + Modifier */
```

#### **Benefits**
- **🛡️ Design System Isolation**: No CSS collisions with other design systems
- **🎯 Clear Ownership**: Instantly recognizable treXis Design System styles
- **📦 Microfrontend Safety**: Isolated design system styles across different MFEs
- **🔍 Easy Debugging**: Quickly identify treXis Design System vs application styles

### 2. CSS Variable Foundation

All components use CSS custom properties for styling, enabling instant theme switching:

```css
.txb-card {
  background: var(--ds-card-bg);
  border: 1px solid var(--ds-card-border);
  box-shadow: var(--ds-card-shadow);
  color: var(--ds-text-primary);
}
```

### 2. Tailwind Plugin System

Custom Tailwind plugins generate utility classes:

```typescript
// libs/ui/ui-sdk/src/tailwind/plugins/card.ts
export default plugin(({ addComponents }) => {
  addComponents({
    '.txb-card': {
      background: 'var(--ds-card-bg)',
      border: '1px solid var(--ds-card-border)',
      borderRadius: 'var(--ds-radius-lg)',
      boxShadow: 'var(--ds-card-shadow)'
    }
  });
});
```

### 3. PrimeNG Integration

The UI SDK wraps PrimeNG components with `txb-` conventions:

```typescript
// Component wrapping pattern (NO styles in component)
@Component({
  selector: 'txb-component',           // treXis Design System selector
  template: `<p-component [class]="'txb-component ' + variant">` // PrimeNG + txb class
  // NO styles - handled by PrimeNG preset in theme package
})
```

**Styling comes from PrimeNG preset:**
```typescript
// In theme package: libs/ui-theme-tenant/src/lib/theme.ts
export const tenantPreset = definePreset({ preset: 'lara' }, {
  components: {
    component: {
      /* Map design tokens to PrimeNG component styling */
      background: 'var(--ds-brand-500)',        // Tenant brand color
      color: 'var(--ds-text-inverse)',          // Tenant text color
      root: {
        borderRadius: 'var(--ds-radius-lg)',    // Design system radius
        fontFamily: 'var(--ds-font-family)'     // Tenant font
      }
    }
  }
});
```

**Benefits:**
- **Consistent naming**: All use `txb-*` selectors (treXis Design System)
- **Theme integration**: PrimeNG inherits design tokens via preset
- **Clean separation**: Components handle logic, presets handle styling
- **API control**: Expose only needed properties

### 4. Theme Integration

Themes provide CSS variables that components consume:

```typescript
// Theme definition
export const zifiTheme = {
  cssVars: {
    '--ds-brand-500': '#131335',
    '--ds-accent-500': '#666799',
    '--ds-card-bg': '#FFFFFF',
    '--ds-card-border': '#E2E8F0'
  }
};
```

## 🔄 Component Lifecycle

### 1. Development Flow

```
Create Component ──► Define in Atomic Tier ──► Add CSS via Tailwind Plugin
                                               │
                                               ▼
Build & Test ◄── Add to Main Index ◄── Export from Public API
```

### 2. Usage Flow

```
Host App ──► Import from @treXis/ui-sdk ──► Use Component in Template
                                           │
                                           ▼
Rendered Component ◄── Theme Variables Applied ◄── Styles Auto-Applied
```

## 🎯 Design Principles

### 1. Separation of Concerns

**Components handle logic and templates only. Styles come from Tailwind plugins.**

```typescript
// ✅ CORRECT - Component focuses on logic
@Component({
  selector: 'txb-card',
  template: `<div class="txb-card" [ngClass]="variant">...</div>`
  // NO styles property - handled by Tailwind plugin
})

// ❌ WRONG - Mixing concerns
@Component({
  selector: 'txb-card', 
  template: `...`,
  styles: [`
    .txb-card { background: var(--ds-card-bg); }  // Should be in plugin
  `]
})
```

**Benefits:**
- **🎯 Single responsibility**: Components handle logic, plugins handle styling
- **🔄 Reusability**: Styles can be used outside Angular components
- **🎨 Consistency**: All `txb-*` styles generated in one place
- **🚀 Performance**: CSS generated at build time, not runtime

### 2. Atomic Design Hierarchy

**Atoms** → **Molecules** → **Organisms**

- **Atoms**: Cannot be broken down further (pill, icon-button, brand-logo)
- **Molecules**: Combinations of atoms (card, card-list-item)
- **Organisms**: Complex compositions (app-shell, topbar, card-list)

### 2. Single Responsibility

Each component has a single, well-defined purpose:

- **TxbPillComponent**: Filter/tag selection
- **TxbCardComponent**: Content container
- **TxbAppShellComponent**: Application layout

### 3. Composition over Inheritance

Components are composed together rather than extended:

```html
<!-- Composition example -->
<txb-card-list [items]="data">
  <!-- Internally uses TxbCard + TxbCardListItem -->
</txb-card-list>
```

## 🔧 Technical Architecture

### 1. Build System

```bash
# CSS Generation
tailwindcss → styles.generated.css → StylesInjectorComponent

# Component Building  
ng-packagr → Angular Package → npm publish
```

### 2. Module Federation Support

Components work seamlessly in microfrontend architectures:

```typescript
// Host application
import { TxbAppShellComponent } from '@treXis/ui-sdk';

// Remote microfrontend
import { TxbCardComponent } from '@treXis/ui-sdk';
```

### 3. Tree Shaking

Secondary entry points enable optimal bundle sizes:

```typescript
// Import only what you need
import { TxbPillComponent } from '@trexis/ui-sdk-atoms/pill';
// vs importing everything
import { TxbPillComponent } from '@treXis/ui-sdk';
```

## 🚀 Performance Considerations

### 1. CSS Optimization

- **Minified CSS**: Production builds use minified Tailwind output
- **Purged unused styles**: Only used classes are included
- **CSS variables**: Runtime theme switching without rebuilds

### 2. Bundle Optimization

- **Tree shaking**: Import only needed components
- **Secondary entry points**: Granular imports
- **Shared dependencies**: PrimeNG and Angular shared across MFEs

### 3. Runtime Performance

- **ViewEncapsulation.None**: Optimal CSS cascade
- **OnPush change detection**: Minimal re-renders
- **CSS variables**: Hardware-accelerated theme switching

## 🔒 Security & Best Practices

### 1. Encapsulation

- **Standalone components**: No global dependencies
- **Scoped styles**: BEM prevents style conflicts
- **Type safety**: Full TypeScript support

### 2. Accessibility

- **ARIA support**: Built-in accessibility attributes
- **Keyboard navigation**: Full keyboard support
- **Screen reader**: Semantic HTML structure

### 3. Maintainability

- **Clear naming**: BEM + atomic design conventions
- **Documentation**: Comprehensive component docs
- **Testing**: Unit and integration tests

## 📊 Metrics & Monitoring

### Bundle Size Targets

- **Atoms**: < 5KB each
- **Molecules**: < 10KB each  
- **Organisms**: < 20KB each
- **Full SDK**: < 100KB minified

### Performance Benchmarks

- **Theme switching**: < 150ms
- **Component rendering**: < 16ms
- **CSS cascade**: < 5ms

## 🔮 Future Roadmap

### Planned Features

- **More atomic components**: Additional UI primitives
- **Advanced organisms**: Complex layout patterns
- **Animation system**: Consistent motion design
- **Dark mode**: Comprehensive dark theme support
- **Accessibility**: WCAG 2.1 AA compliance

### Migration Path

- **Gradual adoption**: Incremental component migration
- **Backward compatibility**: Deprecated import paths
- **Version management**: Semantic versioning
- **Breaking changes**: Clear migration guides
