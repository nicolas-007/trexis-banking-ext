# Creating a Business SDK in TXB

This guide shows how to create a typed, DI-driven SDK that works in the host and in MFEs with Angular Native Federation.

## Overview

Business SDKs in TXB follow a **ports and adapters** (hexagonal) architecture pattern, providing:
- **Type-safe contracts** via ports (interfaces + injection tokens)
- **Swappable implementations** (GraphQL, REST, mock) via adapters
- **Facade pattern** for simplified consumer APIs
- **Federation-safe DI** ensuring singleton instances across host and remotes

## Goals
- **Strongly typed API surface** via ports (interfaces + `InjectionToken`)
- **Injectable implementation** (GraphQL, REST, mock) that implements the port
- **Simple provider factory** for consumers to register SDK
- **Federation-safe** (singletons, shared libs) across host and MFEs

## Architecture Pattern

```
┌─────────────────────────────────────────────────────────────┐
│                     CONSUMER (Host/MFE)                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  YourFacade (providedIn: 'root')                     │   │
│  │  - Simplified API for components                     │   │
│  │  - Injects YOUR_API port                             │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    PORT (Contract)                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  YOUR_API: InjectionToken<YourApi>                   │   │
│  │  interface YourApi {                                 │   │
│  │    list(params): Observable<Thing[]>                 │   │
│  │  }                                                    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  ADAPTER (Implementation)                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  GraphqlYourApi implements YourApi                   │   │
│  │  - Uses Apollo/GraphQL codegen                       │   │
│  │  - Maps GQL responses to domain models               │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  RestYourApi implements YourApi (alternative)        │   │
│  │  - Uses HttpClient                                   │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  MockYourApi implements YourApi (testing)            │   │
│  │  - Returns mock data                                 │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Step-by-Step Implementation

### 1) Define Domain Models

Domain models are pure TypeScript interfaces representing your business entities. Keep them in a separate `@trexis/domain-*` library.

```ts
// libs/domain/your-domain/src/lib/models.ts
export interface Thing { 
  id: string; 
  name?: string;
  status?: 'active' | 'inactive';
  createdAt?: string;
}
```

**Why separate?** Domain models can be shared across multiple SDKs without circular dependencies.

### 2) Define a Port (API Contract)

A **port** is an interface that defines the contract for data access, plus an `InjectionToken` for Angular DI.

```ts
// libs/business/your-sdk/src/lib/ports/your.api.ts
import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Thing } from '@trexis/domain-your-domain';

/**
 * Port (interface) for Thing data access
 */
export interface YourApi {
  list(params?: { filter?: string }): Observable<Thing[]>;
  getById(id: string): Observable<Thing | null>;
  create(thing: Omit<Thing, 'id'>): Observable<Thing>;
  update(id: string, changes: Partial<Thing>): Observable<Thing>;
  delete(id: string): Observable<void>;
}

/**
 * Injection token for the port
 * This enables swapping implementations (GraphQL, REST, mock)
 */
export const YOUR_API = new InjectionToken<YourApi>('YOUR_API');
```

**Key Points:**
- Interface defines all operations (CRUD, queries, commands)
- Returns `Observable` for async operations (RxJS)
- Injection token allows DI and adapter swapping

## 3) Provide configuration tokens (optional)
```ts
// libs/business/your-sdk/src/lib/config.ts
import { InjectionToken } from '@angular/core';

export interface YourConfig { baseUrl?: string }
export const YOUR_CONFIG = new InjectionToken<YourConfig>('YOUR_CONFIG');
```

## 4) Implement a data adapter (GraphQL example)
```ts
// libs/business/your-sdk/src/lib/data-access/graphql.adapter.ts
import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { YOUR_API } from '../ports/your.api';
import type { Thing } from '@trexis/domain-your-domain';

@Injectable({ providedIn: 'root' })
export class GraphqlYourApi implements YOUR_API {
  private readonly apollo = inject(Apollo);

  list(): Observable<Thing[]> {
    // Replace with codegen GQL service or apollo.query
    return of([]);
  }
}
```

## 5) Provider factory
```ts
// libs/business/your-sdk/src/lib/providers.ts
import { Provider } from '@angular/core';
import { YOUR_API } from './ports/your.api';
import { YOUR_CONFIG, YourConfig } from './config';
import { GraphqlYourApi } from './data-access/graphql.adapter';

export function provideYourSdk(opts: { config?: YourConfig } = {}): Provider[] {
  return [
    { provide: YOUR_CONFIG, useValue: opts.config ?? {} },
    { provide: YOUR_API, useClass: GraphqlYourApi },
  ];
}
```

## 6) Facade (optional)
```ts
// libs/business/your-sdk/src/lib/your.facade.ts
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { YOUR_API } from './ports/your.api';
import type { Thing } from '@trexis/domain-your-domain';

@Injectable({ providedIn: 'root' })
export class YourFacade {
  private readonly api = inject(YOUR_API);
  list(): Observable<Thing[]> { return this.api.list(); }
}
```

## 7) Wire it in consumers
- Host app:
```ts
// apps/host/src/app/app.config.ts
import { provideYourSdk } from '@trexis/business-your-sdk';
export const appConfig = { providers: [ ...provideYourSdk() ] };
```
- Remote route:
```ts
// apps/remote/src/app/entry.routes.ts
providers: [ ...provideYourSdk() ]
```

## 8) Federation: share singletons
In `federation.config.js` of host and remotes:
```js
shared: {
  '@angular/core': { singleton: true, strictVersion: false },
  '@angular/common': { singleton: true, strictVersion: false },
  'rxjs': { singleton: true, strictVersion: false },
  '@trexis/business-your-sdk': { singleton: true, strictVersion: false },
  '@trexis/domain-your-domain': { singleton: true, strictVersion: false },
}
```

## 9) Testing
- Use mocks by swapping the provider: `{ provide: YOUR_API, useValue: mockImpl }`
- Provide at route/component for localized tests

## 10) Naming Conventions
- **Package**: `@trexis/business-your-sdk`
- **Port token**: `YOUR_API` (SCREAMING_SNAKE_CASE)
- **Provider function**: `provideYourSdk` (camelCase with `provide` prefix)
- **Adapter class**: `GraphqlYourApi` (PascalCase with tech + domain + `Api` suffix)
- **Facade class**: `YourFacade` (PascalCase with domain + `Facade` suffix)

## Troubleshooting

### `NullInjectorError: No provider for InjectionToken YOUR_API`
**Cause:** SDK provider not registered in host or remote route.
**Fix:** Add `...provideYourSdk()` to `app.config.ts` or route `providers` array.

### Token identity mismatch across host/remote
**Cause:** SDK bundled separately in host and remote (non-singleton).
**Fix:** Add SDK to `shared` in `federation.config.js` with `singleton: true`.

### Circular dependency with TENANT_CONFIG
**Cause:** Provider factory tries to inject config at provider setup time.
**Fix:** Use factory form that defers injection: `provideTrexisGraphqlClients(() => { const cfg = inject(TENANT_CONFIG); ... })`

## Real-World Example: Accounts Transactions SDK

See `libs/business/accounts-transactions-sdk/` for a complete implementation:
- **Port**: `ACCOUNTS_TRANSACTIONS_API` in `ports/accounts-transactions.api.ts`
- **Adapter**: `GraphqlAccountsTransactionsApi` in `data-access/graphql.adapter.ts`
- **Facade**: `AccountsTransactionsFacade` in `accounts-transactions.facade.ts`
- **Provider**: `provideAccountsTransactionsSdk` in `providers.ts`
- **Models**: `Account`, `Transaction` in `@trexis/domain-accounts-transactions-models`

This SDK demonstrates:
- GraphQL adapter with codegen (`ListAccountsGQL`, `GetAccountDetailsGQL`)
- Response mapping from GraphQL to domain models
- Facade with simplified APIs (`listAccounts`, `getAccountDetails`)
- Federation sharing across host and remotes
