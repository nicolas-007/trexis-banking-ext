# UI Features That Integrate With MFEs

Path: `libs/ui/ui-sdk/src/features`

## Overview

Feature components are **smart UI components** that bridge Business SDKs and presentational UI. They coordinate data fetching, state management, and user interactions, providing ready-to-use widgets for MFEs.

**Key Characteristics:**
- **Smart components**: Inject Business SDK facades, manage state
- **Self-contained**: Include loading states, error handling, data transformations
- **Standalone**: Can be lazy-loaded directly by MFE routes
- **Theme-aware**: Use TXB design system and CSS variables
- **Federation-safe**: Share as singletons across host and remotes

## Feature Components

### Accounts Transactions UI
**Entry:** `@trexis/ui-sdk-features/accounts-transactions-ui`

**Component:** `AccountsTransactionsWidgetComponent`
- **Selector:** `txb-accounts-transactions-widget`
- **Facades:** `AccountsTransactionsFacade`, `WorkspaceFacade`
- **Features:**
  - Loads accounts for selected workspace
  - Groups accounts into sections (Checking, Savings, Credit Cards, Loans, Investments)
  - Displays loading skeleton (PrimeNG Skeleton)
  - Shows account cards with balances, rewards, available credit
  - Calculates section totals

**Usage in MFE:**
```ts
// apps/accounts-transactions/src/app/remote-entry/entry.routes.ts
import { AccountsTransactionsWidgetComponent } from '@trexis/ui-sdk-features/accounts-transactions-ui';

export const routes: Route[] = [
  { 
    path: '', 
    providers: [
      provideHttpClient(),
      ...provideTrexisGraphqlClients({ userHttp: '...', userWs: '...' }),
      ...provideWorkspaceFromGraphql({ isEmployeeApp: false, storageKey: 'workspaceID' }),
      ...provideWorkspaceSessionStorage({ key: 'workspaceID', mode: 'session' }),
      ...provideAccountsTransactionsSdk(),
    ],
    loadComponent: () => Promise.resolve(AccountsTransactionsWidgetComponent) 
  }
];
```

**Template Structure:**
```html
<!-- Loading skeleton -->
<div *ngIf="loading()">
  <p-skeleton width="10rem" styleClass="mb-2" />
  <p-skeleton width="100%" height="150px" />
</div>

<!-- Account sections -->
<div *ngIf="!loading()">
  <section *ngFor="let section of accountSections()">
    <h2>{{ section.title }} ({{ section.accounts.length }})</h2>
    <txb-account-card-full 
      *ngFor="let account of section.accounts"
      [cardName]="account.name"
      [currentBalance]="account.balances?.available | currency"
      (more)="openAccount(account)"
    />
  </section>
</div>
```

### Workspaces UI (Context Switcher)
**Entry:** `@trexis/ui-sdk-features/workspaces-ui/txb-context-switcher.component`

**Component:** `TxbContextSwitcherComponent`
- **Selector:** `txb-context-switcher`
- **Type:** Presentational (pure UI, no facade injection)
- **Features:**
  - Displays workspace selection cards
  - Shows loading skeleton during workspace fetch
  - Displays account count and total balance per workspace
  - Emits selection and configuration events

**Usage in Page:**
```ts
// apps/workspaces/src/app/pages/workspace-switch.page.ts
import { TxbContextSwitcherComponent } from '@trexis/ui-sdk-features/workspaces-ui';
import { WorkspaceFacade } from '@trexis/business-workspace-sdk';

@Component({
  selector: 'workspaces-switch-page',
  standalone: true,
  imports: [TxbContextSwitcherComponent],
  template: `
    <txb-context-switcher
      [options]="options()"
      [selectedId]="selectedId()"
      [headerTitle]="currentTitle()"
      [headerSubline]="currentSubline()"
      [loading]="loading()"
      (selectedChange)="onSelect($event)"
      (configure)="onConfigure()"
    />
  `
})
export class WorkspaceSwitchPage implements OnInit {
  private readonly facade = inject(WorkspaceFacade);
  private readonly router = inject(Router);

  loading = signal(true);
  options = signal<WorkspaceOption[]>([]);
  selectedId = signal<string | null>(null);
  currentTitle = signal('All Accounts');
  currentSubline = signal('');

  ngOnInit() {
    this.facade.init().subscribe({ complete: () => this.loading.set(false) });
    this.facade.workspaces().subscribe(list => this.options.set(list.map(toOption)));
    this.facade.selectedId().subscribe(id => this.selectedId.set(id));
  }

  onSelect(workspaceId: string) {
    this.facade.select(workspaceId);
    this.router.navigateByUrl('/accounts');
  }

  onConfigure() {
    this.router.navigateByUrl('/settings');
  }
}
```

## Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MFE Route/Page                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  WorkspaceSwitchPage (smart component)               │   │
│  │  - Injects WorkspaceFacade                           │   │
│  │  - Manages loading, options, selection state         │   │
│  │  - Maps workspace data to UI model                   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│            UI SDK Feature Component                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  AccountsTransactionsWidgetComponent (smart)         │   │
│  │  - Injects AccountsTransactionsFacade                │   │
│  │  - Injects WorkspaceFacade                           │   │
│  │  - Handles data fetching and transformations         │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  TxbContextSwitcherComponent (presentational)        │   │
│  │  - No facade injection                               │   │
│  │  - Pure @Input/@Output                               │   │
│  │  - Controlled by parent page                         │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Naming Convention
- **Component classes:** `TxbXxxComponent` (PascalCase with `Txb` prefix)
- **Selectors:** `txb-xxx` (kebab-case with `txb-` prefix)
- **File names:** `txb-xxx.component.ts` (kebab-case)

## Federation Configuration

Feature components live in `@trexis/ui-sdk` and should be shared as singletons:

```js
// federation.config.js (host and remotes)
shared: {
  '@trexis/ui-sdk': { singleton: true, strictVersion: false },
  '@trexis/business-accounts-transactions-sdk': { singleton: true, strictVersion: false },
  '@trexis/business-workspace-sdk': { singleton: true, strictVersion: false },
}
```

## Provider Order

Always provide dependencies in this order:
```ts
providers: [
  // 1. HTTP client
  provideHttpClient(),
  
  // 2. GraphQL clients
  ...provideTrexisGraphqlClients({ userHttp: '...', userWs: '...' }),
  
  // 3. Business SDKs (depend on GraphQL)
  ...provideWorkspaceFromGraphql({ isEmployeeApp: false, storageKey: 'workspaceID' }),
  ...provideWorkspaceSessionStorage({ key: 'workspaceID', mode: 'session' }),
  ...provideAccountsTransactionsSdk(),
]
```

## Troubleshooting

### `NullInjectorError` for Business SDK
**Cause:** SDK providers missing from route or app config.
**Fix:** Add SDK providers to route's `providers` array (see Provider Order above).

### Feature component not loading in MFE
**Cause:** Component not imported in route or wrong path.
**Fix:** Import from correct feature path:
```ts
import { AccountsTransactionsWidgetComponent } from '@trexis/ui-sdk-features/accounts-transactions-ui';
```

### Loading state stuck at `true`
**Cause:** Facade `init()` or `load()` not completing.
**Fix:** Check facade subscription completion:
```ts
this.facade.init().subscribe({ 
  complete: () => this.loading.set(false),
  error: (err) => { console.error(err); this.loading.set(false); }
});
```

## Related Documentation
- **[CREATE-SDK.md](../CREATE-SDK.md)** - Building Business SDKs for feature components
- **[API-CLIENT-GRAPHQL-SHARED-SDK.md](../API-CLIENT-GRAPHQL-SHARED-SDK.md)** - GraphQL client setup
- **[UI-SDK-IMPLEMENTATION.md](../UI-SDK-IMPLEMENTATION.md)** - TXB design system and component structure
