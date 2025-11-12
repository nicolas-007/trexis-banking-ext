# Using the GraphQL Client Shared SDK

Path: `libs/platform/api-client-graphql-shared-sdk`

## Overview

This package provides centralized GraphQL client configuration for TXB applications. It wires Apollo clients with HTTP and WebSocket links, ensuring consistent GraphQL setup across host applications and MFEs.

**Key Features:**
- Single `provideTrexisGraphqlClients` factory for all GraphQL configuration
- Automatic Apollo client registration (default + named clients)
- Support for both user and employee GraphQL endpoints
- Built-in `withCredentials: true` for authenticated requests
- Factory form for dynamic configuration (e.g., from `TENANT_CONFIG`)
- Federation-safe singleton sharing

## Quick Start
```ts
// app.config.ts (host or remote)
import { provideTrexisGraphqlClients } from '@trexis/platform-api-client-graphql-shared-sdk';

export const appConfig = {
  providers: [
    ...provideTrexisGraphqlClients({
      userHttp: 'https://graphql.dev.trexis.cloud/user',
      userWs:  'wss://graphql.dev.trexis.cloud/user/ws',
      // optionally employeeHttp/employeeWs
    })
  ]
};
```

- Registers Apollo under the default client using the user endpoints
- If `employeeHttp` is provided, a named client `employee` is added via `APOLLO_NAMED_OPTIONS`
- Sets `withCredentials: true` by default

## Factory Form (read from a token)
```ts
// Providers can be computed at runtime (e.g., from TENANT_CONFIG)
...provideTrexisGraphqlClients(() => {
  const cfg = inject(TENANT_CONFIG);
  const idp = cfg.idps[cfg.defaultIdp];
  return {
    userHttp: `${idp.apiBase}/user`,
    userWs: `${idp.apiBase}/user/ws`,
  };
})
```

## How Apollo Is Registered
- Internally calls `provideApollo(() => ApolloClientOptions)` for the default client
- Optionally provides `APOLLO_NAMED_OPTIONS` for additional named clients
- You do NOT need to call `provideApollo` yourself

## HttpClient Requirement
Ensure `provideHttpClient()` is added in your root or route providers (needed for `HttpLink`).

## Federation Tips
Share singletons across host/remotes:
```js
shared: {
  '@angular/core': { singleton: true, strictVersion: false },
  '@angular/common': { singleton: true, strictVersion: false },
  '@angular/common/http': { singleton: true, strictVersion: false },
  'apollo-angular': { singleton: true, strictVersion: false },
  '@apollo/client/core': { singleton: true, strictVersion: false },
  'rxjs': { singleton: true, strictVersion: false },
  '@trexis/platform-api-client-graphql-shared-sdk': { singleton: true, strictVersion: false }
}
```

## Using With Business SDKs

Business SDK adapters (e.g., Accounts Transactions, Workspace) inject Apollo and GraphQL codegen services. **Always provide GraphQL clients before Business SDKs.**

```ts
providers: [
  // 1. HttpClient (required by Apollo HttpLink)
  provideHttpClient(),
  
  // 2. GraphQL clients (sets up Apollo)
  ...provideTrexisGraphqlClients({ 
    userHttp: 'https://graphql.dev.trexis.cloud/user', 
    userWs: 'wss://graphql.dev.trexis.cloud/user/ws' 
  }),
  
  // 3. Business SDKs (depend on Apollo)
  ...provideAccountsTransactionsSdk(),
  ...provideWorkspaceFromGraphql({ isEmployeeApp: false, storageKey: 'workspaceID' }),
  ...provideWorkspaceSessionStorage({ key: 'workspaceID', mode: 'session' }),
]
```

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│            provideTrexisGraphqlClients                      │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  1. Create HttpLink (HTTP transport)                 │   │
│  │  2. Create WebSocketLink (WS transport, optional)    │   │
│  │  3. Register Apollo default client                   │   │
│  │     - APOLLO_OPTIONS provider                        │   │
│  │     - InMemoryCache                                  │   │
│  │     - split(ws, http) link                           │   │
│  │  4. Register named clients (optional)                │   │
│  │     - APOLLO_NAMED_OPTIONS provider                  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              Business SDK Adapters                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  GraphqlAccountsTransactionsApi                      │   │
│  │  - inject(Apollo)                                    │   │
│  │  - inject(ListAccountsGQL) // codegen service        │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  GraphqlWorkspaceApi                                 │   │
│  │  - inject(Apollo)                                    │   │
│  │  - inject(ListWorkspacesGQL) // codegen service      │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Named Clients (Employee vs User)

For apps that need separate employee and user GraphQL endpoints:

```ts
...provideTrexisGraphqlClients({
  userHttp: 'https://graphql.dev.trexis.cloud/user',
  userWs: 'wss://graphql.dev.trexis.cloud/user/ws',
  employeeHttp: 'https://graphql.dev.trexis.cloud/employee',
  employeeWs: 'wss://graphql.dev.trexis.cloud/employee/ws',
})
```

Access named clients in adapters:
```ts
import { Apollo } from 'apollo-angular';

@Injectable({ providedIn: 'root' })
export class EmployeeAdapter {
  private readonly apollo = inject(Apollo);

  listEmployees() {
    // Use named 'employee' client
    return this.apollo.use('employee').query({ query: LIST_EMPLOYEES });
  }
}
```

## Troubleshooting

### `NullInjectorError: No provider for _Apollo`
**Cause:** `provideHttpClient()` missing or GraphQL SDK not provided.
**Fix:** Add both before Business SDKs:
```ts
providers: [
  provideHttpClient(), // Required!
  ...provideTrexisGraphqlClients({ ... }),
]
```

### `TypeError: Cannot read properties of undefined (reading 'tenant')`
**Cause:** Trying to inject `TENANT_CONFIG` at provider setup time (before `APP_INITIALIZER` runs).
**Fix:** Use factory form to defer injection:
```ts
...provideTrexisGraphqlClients(() => {
  const cfg = inject(TENANT_CONFIG); // Injected later
  return { userHttp: cfg.apiBase, userWs: cfg.wsBase };
})
```

### WebSocket not connecting
**Cause:** Missing `userWs` or `employeeWs` endpoint.
**Fix:** Provide WebSocket endpoints; if not needed, omit them (HTTP-only mode).

### Duplicate Apollo instances in federation
**Cause:** Apollo not shared as singleton.
**Fix:** Add to `shared` in `federation.config.js`:
```js
shared: {
  'apollo-angular': { singleton: true, strictVersion: false },
  '@apollo/client/core': { singleton: true, strictVersion: false },
}
```

## Related Documentation
- **[CREATE-SDK.md](../CREATE-SDK.md)** - Building Business SDKs that use GraphQL
- **GraphQL Codegen** - See `libs/platform/api-client-graphql-shared-sdk/codegen.ts` for schema generation
