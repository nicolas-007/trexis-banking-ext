# TXB Design System Atomic Design Principles

## 🎯 Overview

The **TXB Design System** is built on **Brad Frost's Atomic Design** methodology, organizing components into a clear hierarchy that promotes reusability, consistency, and maintainability.

## 🧬 Atomic Design Hierarchy

### The 5 Levels

```
Atoms → Molecules → Organisms → Templates → Pages
```

In our UI SDK, we implement the first three levels:

## 🔹 Atoms

**Atoms** are the basic building blocks of matter. In interfaces, atoms are the foundational components that can't be broken down further without losing their meaning.

### Characteristics

- **Indivisible**: Cannot be broken down further
- **Functional**: Serve a single, specific purpose  
- **Reusable**: Used across multiple molecules and organisms
- **Abstract**: Often not useful alone, but essential as building blocks

### UI SDK Atoms

#### `TxbPillComponent`
```typescript
// Single filter/tag element
<txb-pill [active]="isSelected" (toggled)="onToggle()">
  Filter Name
</txb-pill>
```

**Purpose**: Individual selectable filter or tag
**Context**: Used in pill groups, toolbars, status displays

#### `TxbIconButtonComponent`
```typescript
// Single interactive icon button
<txb-icon-button 
  [active]="isActive"
  icon="pi pi-th-large"
  (clicked)="onAction()">
</txb-icon-button>
```

**Purpose**: Single action button with icon
**Context**: Used in toolbars, card headers, navigation

#### `TxbBrandLogoComponent`
```typescript
// Theme-aware brand logo
<txb-brand-logo variant="header" alt="Brand Logo"></txb-brand-logo>
```

**Purpose**: Display brand identity
**Context**: Used in headers, footers, authentication pages

### Atom Design Principles

1. **Single Responsibility**: Each atom does one thing well
2. **Stateless**: Generally don't manage complex state
3. **Composable**: Designed to be combined into larger components
4. **Theme-Aware**: Use CSS variables for consistent theming

## 🔸 Molecules

**Molecules** are groups of atoms bonded together, representing the smallest fundamental units of a compound.

### Characteristics

- **Purposeful**: Serve a specific interface function
- **Reusable**: Can be used in multiple contexts
- **Composed**: Made up of multiple atoms
- **Functional**: More useful than individual atoms

### UI SDK Molecules

#### `TxbCardComponent`
```typescript
// Content container molecule
<txb-card variant="txb-card--hover">
  <div class="txb-card__header">Title</div>
  <div class="txb-card__body">Content</div>
</txb-card>
```

**Composition**: Container structure + styling atoms
**Purpose**: Flexible content container
**Usage**: Account cards, info panels, form sections

#### `TxbCardListItemComponent`
```typescript
// Structured list item molecule
<txb-card-list-item
  [title]="account.name"
  [subtitle]="account.number"
  [amount]="account.balance"
  [rightSubtle]="'Available'">
</txb-card-list-item>
```

**Composition**: Text atoms + layout structure
**Purpose**: Standardized data row display
**Usage**: Account lists, transaction rows, contact items

### Molecule Design Principles

1. **Functional Unity**: Components work together for a purpose
2. **Flexible**: Accept content and configuration
3. **Consistent**: Follow established patterns
4. **Testable**: Easy to test in isolation

## 🔶 Organisms

**Organisms** are groups of molecules joined together to form distinct sections of an interface.

### Characteristics

- **Complex**: Composed of multiple molecules and atoms
- **Contextual**: Serve specific interface contexts
- **Complete**: Fully functional interface sections
- **Adaptive**: Respond to different content and states

### UI SDK Organisms

#### `TxbAppShellComponent`
```typescript
// Complete application layout
<txb-app-shell>
  <ng-container txbShellHeader><!-- Header --></ng-container>
  <ng-container txbShellSidebar><!-- Navigation --></ng-container>
  <div txbShellMain><!-- Content --></div>
</txb-app-shell>
```

**Composition**: Layout structure + content projection
**Purpose**: Complete application layout system
**Usage**: Host applications, layout templates

#### `TxbTopbarComponent`
```typescript
// Navigation header organism
<txb-topbar
  [brandName]="'Application'"
  [navItems]="menuItems"
  (navSelected)="onNavigate($event)">
  <!-- Action buttons -->
</txb-topbar>
```

**Composition**: Brand logo + navigation + actions
**Purpose**: Complete navigation header
**Usage**: Application headers, MFE headers

#### `TxbCardListComponent`
```typescript
// Complete list display
<txb-card-list [items]="accountData"></txb-card-list>
```

**Composition**: Multiple cards + list items + layout
**Purpose**: Complete data list display
**Usage**: Account lists, transaction lists, any data tables

#### `TxbSectionHeaderComponent`
```typescript
// Page section header
<txb-section-header title="Accounts">
  <div class="flex gap-2">
    <!-- Filter pills -->
    <!-- View toggles -->
  </div>
</txb-section-header>
```

**Composition**: Title + action area + layout
**Purpose**: Page section organization
**Usage**: Page headers, card headers, section dividers

### Organism Design Principles

1. **Complete Functionality**: Fully functional interface sections
2. **Content Agnostic**: Work with different types of content
3. **Responsive**: Adapt to different screen sizes
4. **Accessible**: Include proper ARIA and semantic structure

## 🏗️ Component Relationships

### Dependency Flow

```
                           ATOMIC DESIGN HIERARCHY
                                     
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              🔹 ATOMS                                          │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                        │
│  │  TxbPill    │    │TxbIconButton│    │TxbBrandLogo │                        │
│  │ (filters)   │    │ (actions)   │    │  (branding) │                        │
│  └─────────────┘    └─────────────┘    └─────────────┘                        │
└─────────────────────────────────────────────────────────────────────────────────┘
         │                      │                      │
         ▼                      ▼                      ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                            🔸 MOLECULES                                        │
│  ┌─────────────┐                      ┌─────────────┐                          │
│  │   TxbCard   │                      │TxbCardList  │                          │
│  │ (container) │                      │Item (row)   │                          │
│  └─────────────┘                      └─────────────┘                          │
└─────────────────────────────────────────────────────────────────────────────────┘
         │                                      │
         ▼                                      ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                            🔶 ORGANISMS                                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│  │TxbAppShell  │ │  TxbTopbar  │ │TxbCardList  │ │TxbSection   │               │
│  │ (layout)    │ │ (header)    │ │ (lists)     │ │Header       │               │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘               │
└─────────────────────────────────────────────────────────────────────────────────┘

DEPENDENCY RULES:
✅ Organisms can use Molecules + Atoms
✅ Molecules can use Atoms  
❌ Atoms cannot depend on Molecules or Organisms
❌ Reverse dependencies not allowed
```

### Composition Examples

#### Simple Composition (Molecule)
```html
<!-- TxbCard uses layout atoms -->
<txb-card>
  <div class="txb-card__body">
    <!-- Content atoms -->
  </div>
</txb-card>
```

#### Complex Composition (Organism)
```html
<!-- TxbTopbar uses multiple atoms -->
<txb-topbar>
  <txb-brand-logo></txb-brand-logo>  <!-- Atom -->
  <nav>
    <txb-pill></txb-pill>            <!-- Atom -->
    <txb-pill></txb-pill>            <!-- Atom -->
  </nav>
  <txb-icon-button></txb-icon-button> <!-- Atom -->
</txb-topbar>
```

## 🎯 Design Decisions

### When to Create an Atom

Create an atom when:
- ✅ Component cannot be broken down further
- ✅ Component serves a single, specific function
- ✅ Component will be reused across multiple contexts
- ✅ Component represents a fundamental UI element

Examples: Button, Input, Icon, Logo, Badge

### When to Create a Molecule

Create a molecule when:
- ✅ Component combines multiple atoms
- ✅ Component serves a specific interface function
- ✅ Component is more useful than its individual atoms
- ✅ Component has a clear, focused purpose

Examples: Search form, Navigation item, Card with header

### When to Create an Organism

Create an organism when:
- ✅ Component represents a complete interface section
- ✅ Component combines multiple molecules and atoms
- ✅ Component provides significant functionality
- ✅ Component can stand alone as a feature

Examples: Header, Sidebar, Product list, Data table

## 🚀 Evolution Patterns

### Component Promotion

Components can evolve up the hierarchy:

```
Simple Button ──► Button with Icon ──► Button Group ──► Toolbar ──► Complete Header
   (Atom)            (Atom)           (Molecule)      (Organism)    (Organism)
```

### Component Decomposition

Large components can be broken down:

```
Complex Form ──► Form Sections ──► Form Fields ──► Input Atoms
 (Organism)       (Organism)       (Molecule)       (Atom)
```

## 📏 Sizing Guidelines

### Complexity Targets

- **Atoms**: 1-50 lines of template
- **Molecules**: 50-150 lines of template  
- **Organisms**: 150+ lines of template

### Responsibility Scope

- **Atoms**: Single UI element
- **Molecules**: Single interface function
- **Organisms**: Complete interface section

## 🔧 Implementation Strategy

### 1. Start with Atoms

Begin by identifying the most basic, reusable elements:

```typescript
// Identify atoms first
TxbButton, TxbInput, TxbIcon, TxbBadge
```

### 2. Combine into Molecules

Group atoms that commonly work together:

```typescript
// Combine related atoms
TxbSearchBox = TxbInput + TxbButton + TxbIcon
```

### 3. Build Organisms

Create complete interface sections:

```typescript
// Build complete sections
TxbHeader = TxbLogo + TxbNavigation + TxbUserMenu
```

### 4. Iterate and Refine

Continuously evaluate and improve the hierarchy:

- **Extract common patterns** into reusable components
- **Promote successful molecules** to organisms if they grow
- **Decompose complex organisms** if they become unwieldy

## 📚 Further Reading

- **[Atomic Design Book](https://atomicdesign.bradfrost.com/)** - Brad Frost's original methodology
- **[Component Driven Development](https://www.componentdriven.org/)** - Modern component development practices
- **[Design Systems](https://www.designsystems.com/)** - Design system best practices
