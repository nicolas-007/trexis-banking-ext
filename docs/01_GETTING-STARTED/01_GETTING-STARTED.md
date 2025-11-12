# Getting Started with treXis Web App SDK

This guide will get you up and running with the treXis Web App SDK in just a few minutes.

##  Quick Start (2 minutes)

### 1. Install Dependencies

```bash
npm install --legacy-peer-deps
```

### 2. Start the Demo

```bash
# Start watching the Tailwind CSS file for changes
npm run watch:ui-sdk:css

# Terminal 1: Start remotes
npm run serve:remotes

# Terminal 2: Start hosts
npm run serve:hosts
```

### 3. View Results

- **Host Application**: http://localhost:4200/accounts
- **Remote Standalone**: http://localhost:4201

You should see mock accounts data loaded through the micro-frontend architecture!

## What You Just Saw

1. **Host Application** (`small-business-banking`) running on port 4200
2. **Remote Module** (`accounts-transactions`) running on port 4201
3. **Dynamic Loading**: Host loads remote at runtime via Native Federation
4. **UI Component**: Renders accounts using Business SDK
5. **Platform SDKs**: Handle identity, data models, state, and GraphQL

## Architecture Flow

```
Host App (4200) 
    ↓ loads dynamically
Remote MFE (4201)
    ↓ imports
UI Library (@treXis/ui-accounts-transactions)
    ↓ consumes  
Business SDK (@treXis/business-accounts-transactions-sdk)
    ↓ depends on
Platform SDKs (identity, data, state, graphql)
```

##  Try Different Scenarios

### Test Multiple Hosts

```bash
# Start watching CSS file for changes
npm run watch:ui-sdk:css

# Terminal 1: Remotes
npm run serve:remotes

# Terminal 2: Small Business Host  
npm run serve:host1

# Terminal 3: Employee Banking Host
npm run serve:host2
```

Visit:
- http://localhost:4200 (Small Business)
- http://localhost:4300 (Employee Banking)

Both hosts load the same remote but can have different styling/layouts.

### Test All at Once

```bash
# Install concurrently first
npm install -g concurrently

# Start everything
npm run serve:all
```

## ️ Development Workflow

### 1. Build Libraries First

```bash
npm run build:libs
```

This builds all Platform SDKs, Business SDKs, and UI components.

### 2. Start Development

```bash
npm run watch:ui-sdk:css # Start Tailwind CSS file watcher
npm run serve:remotes  # Start remote first
npm run serve:host1   # Then start host
```

### 3. Make Changes

- **Platform SDK changes**: Rebuild with `nx build platform-*-sdk`
- **Business SDK changes**: Rebuild with `nx build business-*-sdk`  
- **UI changes**: Rebuild with `nx build ui-*`
- **Remote changes**: Hot reload automatically
- **Host changes**: Hot reload automatically

### 4. Test Changes

```bash
npm run test:all
npm run lint:all
```

##  Project Structure Walkthrough

```
.
└── trexis-banking-web-mf-sdk/
    ├── apps/
    │   ├── small-business-banking                   # Host App 1/
    │   │   ├── src/main.ts                            # Federation bootstrap
    │   │   ├── src/app/app.routes.ts                  # Routes to remotes
    │   │   └── public/assets/                         # Federation manifest
    │   ├── employee-banking                         # Host App 2
    │   ├── accounts-transactions                    # Remote MFE/
    │   │   ├── federation.config.js                   # Federation config
    │   │   └── src/app/remote-entry/entry.routes.ts    # Entry component
    │   ├── payments...                              # Remote MFE
    │   ├── ui-header...                             # Remote MFE
    │   ├── ui-sidebar...                            # Remote MFE
    │   ├── user-profile...                          # Remote MFE
    │   └── workspaces...                            # Remote MFE
    └── libs/
        ├── business/
        │   └── accounts-transactions-sdk
        ├── domain/
        │   └── accounts-transactions-models/
        │       └── src/lib/models.ts                    # Interfaces
        ├── platform                                 # Low-level services/
        │   ├── identity-shared-sdk                    # Authentication
        │   ├── data-model-shared-sdk                  # Type definitions
        │   ├── state-shared-sdk                       # State management
        │   └── api-client-graphql-*                   # API client
        └── ui/
            ├── features/
            │   └── accounts-transactions-ui            # Pages & Remote internal routing
            └── ui-sdk                              # atoms/molecules/organisms/directives
```


## Understanding the Code

### 1. Platform SDK Example

```typescript
// libs/platform/identity-shared-sdk/src/lib/identity.ts
export interface AuthTokenProvider {
  getAccessToken(scopes?: string[]): Promise<string | null>;
}

export function provideNoopAuthTokenProvider(): Provider {
  return { provide: AUTH_TOKEN_PROVIDER, useExisting: NoopAuthTokenProvider };
}
```

### 2. Business SDK Example

```typescript
// libs/business/accounts-transactions-sdk/src/lib/accounts-transactions.api.ts
@Injectable({ providedIn: 'root' })
export class AccountsTransactionsApi {
  constructor(@Inject(GRAPHQL_CLIENT) private gql: GraphQLClient) {}

  async listAccounts(): Promise<Account[]> {
    // Uses platform SDKs internally
    return mockData;
  }
}
```

### 3. UI Component Example  

```typescript
// libs/ui/accounts-transactions-ui/src/lib/accounts-transactions-widget.component.ts
@Component({
  providers: [...provideAccountsTransactionsSdk()], // Self-contained
  template: `<div>{{accounts()}}</div>`
})
export class AccountsTransactionsWidgetComponent {
  private api = inject(AccountsTransactionsApi);
  // Uses Business SDK
}
```

### 4. Remote Entry

```typescript
// apps/accounts-transactions/src/app/remote-entry/remote-entry.component.ts
@Component({
  imports: [AccountsTransactionsWidgetComponent],
  template: `<treXis-accounts-transactions-widget />`
})
export class RemoteEntryComponent {}
```

### 5. Host Routes

```typescript
// apps/small-business-banking/src/app/app.routes.ts
export const appRoutes: Routes = [
  {
    path: 'accounts-transactions',
    loadChildren: () =>
      loadRemoteModule({
        remoteName: 'accounts-transactions',
        exposedModule: './Routes'
      }).then((m: any) => m.routes)
  }
];
```

## Next Steps

### Learn More

1. **[Creating Host Applications](./CREATE-HOST.md)** - Add new host apps
2. **[Creating Remotes](./CREATE-REMOTE.md)** - Build new micro-frontends
3. **[Creating Libraries](./CREATE-LIBRARY.md)** - Platform/Business/UI libraries
4. **[Configuration Guide](./CONFIGURATION.md)** - Advanced configuration

### Try Building Something

1. **Create a new remote**:
   ```bash
   # Follow the CREATE-REMOTE.md guide
   npx nx g @nx/angular:application apps/user-profile --bundler=esbuild
   ```

2. **Create a new UI library**:
   ```bash
   # Follow the CREATE-LIBRARY.md guide  
   npx nx g @nx/angular:library libs/ui/user-profile-ui --publishable
   ```

3. **Add to host routing**:
   ```typescript
   // Add to app.routes.ts
   { path: 'user-profile', loadChildren: () => ... }
   ```

### Common Development Tasks

```bash
# Add a new Platform SDK
npx nx g @nx/angular:library libs/platform/notifications-sdk --publishable

# Add a new Business SDK
npx nx g @nx/angular:library libs/business/user-management-sdk --publishable

# Add a new UI component
npx nx g @nx/angular:library libs/ui/dashboard-ui --publishable

# Generate component in library
npx nx g @nx/angular:component dashboard --project=ui-dashboard-ui

# Build specific library
npx nx build ui-dashboard-ui

# Test specific library
npx nx test ui-dashboard-ui
```

## Troubleshooting

### Remote Not Loading

1. **Check remote is running**: Visit http://localhost:4201
2. **Check federation manifest**: Visit http://localhost:4200/assets/federation.manifest.json
3. **Check browser console**: Look for federation errors

### Library Import Errors

1. **Build libraries first**: `npm run build:libs`
2. **Check TypeScript paths**: Look at `tsconfig.base.json`
3. **Verify import paths**: Use exact `@treXis/` paths

### Port Conflicts

```bash
# Kill processes on ports
npx kill-port 4200 4201 4300

# Check what's using ports
lsof -i :4200
```

## Success Checklist

You're ready to start developing when you can:

- [ ] See accounts data at http://localhost:4200/accounts
- [ ] See the same data at http://localhost:4201 (remote standalone)
- [ ] Both hosts (4200 and 4300) load the remote successfully
- [ ] No console errors in browser
- [ ] `npm run build:libs` completes successfully
- [ ] `npm run test:all` passes

##  Tips for Success

1. **Always start the remote first** - hosts need remotes to be available
2. **Build libraries before apps** - apps depend on built libraries
3. **Use the npm scripts** - they handle complex command sequences
4. **Check the browser console** - federation errors show up there
5. **Follow the dependency direction** - UI → Business → Platform (never reverse)

---

 **You're now ready to build scalable micro-frontends with treXis Web App SDK!**

Need help? Check the detailed guides or troubleshooting sections in the other documentation files.
