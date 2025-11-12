# Identity System API Documentation

## Core Interfaces

### IdentityClient

The main interface for authentication operations.

```typescript
interface IdentityClient {
  // Initialization
  initDone: Promise<void>;
  
  // IDP Management  
  withIdp(idp: IdpName): IdentityClient;
  currentIdp(): IdpName;
  
  // Authentication Flow
  login(opts?: LoginOptions): Promise<void>;
  logout(): Promise<void>;
  
  // Session Management
  isAuthenticated(): Promise<boolean>;
  getAccessToken(): Promise<string|null>;
  getIdToken(): Promise<string|null>;
  getUser<T extends object = any>(): Promise<T|null>;
  
  // Transport & Configuration
  getActiveTransport(): AuthTransport;
  apiBase?(): string | undefined;
  backendAuthBase?(): string | undefined;
  
  // Cookie Transport Helpers
  cookieSessionValid?(): Promise<boolean>;
  getCsrfToken?(): string | null;
  setCsrfToken?(token: string | null): void;
  
  // Event Handling
  onAuthStateChanged(callback: AuthStateCallback): () => void;
}
```

### Types

```typescript
// Identity Provider Names
type IdpName = 'okta' | 'keycloak' | 'entra' | 'entra_cookie' | 'transmit';

// Authentication Transports  
type AuthTransport = 'oidc' | 'cookie';

// Login Options
interface LoginOptions {
  redirectPath?: string;
  prompt?: 'login' | 'none' | 'consent' | 'select_account';
}

// Auth State Change Event
type AuthStateCallback = (event: { 
  idp: IdpName; 
  authenticated: boolean; 
}) => void;
```

### Configuration Types

```typescript
interface TenantConfig {
  tenant?: string;
  defaultIdp: IdpName;
  idps: Partial<Record<IdpName, IdpConfig>>;
}

interface IdpConfig {
  issuer: string;
  clientId: string;
  redirectUri: string;
  postLogoutRedirectUri?: string;
  scope?: string;
  transport?: AuthTransport;
  customAuthParams?: Record<string, string>;
  customTokenParams?: Record<string, string>;
  apiBase?: string;
  cookie?: CookieConfig;
}

interface CookieConfig {
  callbackPath?: string;
  refreshPath?: string;
  attachBearerToApi?: boolean;
}
```

## Method Details

### Core Authentication Methods

#### `initDone: Promise<void>`
**Purpose**: Promise that resolves when the identity system is fully initialized.
**Usage**: Always await this before calling other methods.

```typescript
await identity.initDone;
const isAuth = await identity.isAuthenticated();
```

#### `withIdp(idp: IdpName): IdentityClient`
**Purpose**: Switch to a different identity provider.
**Returns**: The same client instance for method chaining.
**Transport**: Automatically determined based on IDP configuration.

```typescript
const client = identity
  .withIdp('entra_cookie')  // Switch to cookie transport
  .withIdp('entra');        // Switch to OIDC transport
```

#### `currentIdp(): IdpName`
**Purpose**: Get the currently active identity provider.
**Returns**: The active IDP name.

```typescript
const activeIdp = identity.currentIdp(); // 'entra_cookie'
```

#### `login(opts?: LoginOptions): Promise<void>`
**Purpose**: Initiate the authentication flow.
**Parameters**: 
- `redirectPath`: Where to redirect after successful login
- `prompt`: OIDC prompt parameter for specific behavior

```typescript
// Basic login
await identity.login();

// Login with redirect
await identity.login({ redirectPath: '/dashboard' });

// Force re-authentication
await identity.login({ prompt: 'login' });

// Request consent (useful for Transmit Security)
await identity.login({ prompt: 'consent' });
```

#### `logout(): Promise<void>`
**Purpose**: Sign out the user and clear session.
**Behavior**: 
- OIDC: Revokes tokens and redirects to IDP logout
- Cookie: Clears local CSRF tokens and stops refresh timer

```typescript
await identity.logout();
```

### Session Information Methods

#### `isAuthenticated(): Promise<boolean>`
**Purpose**: Check if the user is currently authenticated.
**Behavior**:
- OIDC: Checks token validity via OIDC library
- Cookie: Validates session with backend refresh endpoint

```typescript
const isAuth = await identity.isAuthenticated();
if (isAuth) {
  // User is authenticated
}
```

#### `getAccessToken(): Promise<string|null>`
**Purpose**: Get the current access token (OIDC only).
**Returns**: JWT access token or null if unavailable.
**Cookie Transport**: Always returns null.

```typescript
const token = await identity.getAccessToken();
if (token) {
  // Use token for API calls
}
```

#### `getIdToken(): Promise<string|null>`
**Purpose**: Get the current ID token (OIDC only).
**Returns**: JWT ID token or null if unavailable.
**Cookie Transport**: Always returns null.

```typescript
const idToken = await identity.getIdToken();
```

#### `getUser<T extends object = any>(): Promise<T|null>`
**Purpose**: Get user information from the ID token (OIDC only).
**Generic**: Can be typed for specific user interfaces.
**Cookie Transport**: Always returns null.

```typescript
interface CustomUser {
  name: string;
  email: string;
  roles: string[];
}

const user = await identity.getUser<CustomUser>();
if (user) {
  console.log(`Welcome, ${user.name}!`);
}
```

### Transport and Configuration Methods

#### `getActiveTransport(): AuthTransport`
**Purpose**: Get the current authentication transport mode.
**Returns**: `'oidc'` for token-based, `'cookie'` for cookie-based.

```typescript
const transport = identity.getActiveTransport();
if (transport === 'oidc') {
  // Handle token-based flow
} else if (transport === 'cookie') {
  // Handle cookie-based flow
}
```

#### `apiBase?(): string | undefined`
**Purpose**: Get the configured API base URL.
**Optional**: May not be available in all configurations.

```typescript
const apiBase = identity.apiBase?.();
if (apiBase) {
  // Use for API calls
}
```

#### `backendAuthBase?(): string | undefined`
**Purpose**: Get the backend authentication base URL.
**Optional**: Usually same as apiBase.

```typescript
const authBase = identity.backendAuthBase?.();
```

### Cookie Transport Methods

#### `cookieSessionValid?(): Promise<boolean>`
**Purpose**: Check if the cookie session is valid (cookie transport only).
**Behavior**: Makes a request to the backend refresh endpoint.
**OIDC Transport**: Method may not be available.

```typescript
if (identity.cookieSessionValid) {
  const isValid = await identity.cookieSessionValid();
}
```

#### `getCsrfToken?(): string | null`
**Purpose**: Get the current CSRF token (cookie transport only).
**Returns**: CSRF token string or null.

```typescript
const csrf = identity.getCsrfToken?.();
if (csrf) {
  // Use for API calls requiring CSRF protection
}
```

#### `setCsrfToken?(token: string | null): void`
**Purpose**: Set or clear the CSRF token (cookie transport only).
**Usage**: Typically called internally by the system.

```typescript
identity.setCsrfToken?.('new-csrf-token');
identity.setCsrfToken?.(null); // Clear token
```

### Event Handling

#### `onAuthStateChanged(callback: AuthStateCallback): () => void`
**Purpose**: Listen for authentication state changes.
**Returns**: Unsubscribe function.
**Events**: Fired on login, logout, token expiration.

```typescript
const unsubscribe = identity.onAuthStateChanged(({ idp, authenticated }) => {
  console.log(`Auth state changed: ${idp} - ${authenticated}`);
  if (authenticated) {
    // User logged in
  } else {
    // User logged out or session expired
  }
});

// Clean up listener
unsubscribe();
```

## Provider Functions

### `provideIdentitySdk(options): EnvironmentProviders`
**Purpose**: Configure the Identity SDK for an Angular application.

```typescript
interface ProvideIdentityOptions {
  configUrl: string;      // Path to tenant configuration
  defaultIdp?: IdpName;   // Default identity provider
}

// Usage in main.ts
provideIdentitySdk({
  configUrl: '/assets/tenant-config.json',
  defaultIdp: 'entra_cookie'
})
```

## Guard Functions

### `authCanMatch: CanMatchFn`
**Purpose**: Prevent route matching for unauthenticated users.
**Behavior**: Blocks lazy loading and route resolution.

```typescript
// Usage in routes
{
  path: 'protected',
  canMatch: [authCanMatch],
  loadChildren: () => import('./protected.routes')
}
```

### `authCanActivate: CanActivateFn`
**Purpose**: Prevent navigation for unauthenticated users.
**Behavior**: Blocks route activation and navigation.

```typescript
// Usage in routes
{
  path: 'dashboard',
  canActivate: [authCanActivate],
  component: DashboardComponent
}
```

## Interceptor

### `identityAuthInterceptor: HttpInterceptorFn`
**Purpose**: Automatically attach authentication credentials to HTTP requests.
**Behavior**:
- OIDC: Adds `Authorization: Bearer <token>` headers
- Cookie: Sets `withCredentials: true` for cookie transmission

```typescript
// Usage in main.ts
provideHttpClient(
  withInterceptors([identityAuthInterceptor])
)
```

## Components

### `CallbackComponent`
**Purpose**: Handle authentication callback from identity providers.
**Route**: Should be configured at `/auth/callback`.
**Behavior**: Processes auth codes and redirects to intended destination.

```typescript
// Usage in routes
{
  path: 'auth/callback',
  component: CallbackComponent
}
```

## Error Handling

### Common Error Scenarios

#### Initialization Errors
```typescript
try {
  await identity.initDone;
} catch (error) {
  console.error('Identity initialization failed:', error);
  // Handle initialization failure
}
```

#### Authentication Errors
```typescript
try {
  await identity.login();
} catch (error) {
  console.error('Login failed:', error);
  // Handle login failure
}
```

#### Token Errors
```typescript
const token = await identity.getAccessToken();
if (!token) {
  console.warn('No access token available');
  // Handle missing token
}
```

## Best Practices

### Always Wait for Initialization
```typescript
// Correct
await identity.initDone;
const isAuth = await identity.isAuthenticated();

// Incorrect
const isAuth = await identity.isAuthenticated(); // May fail
```

### Transport-Aware Code
```typescript
// Check transport before using transport-specific features
const transport = identity.getActiveTransport();
if (transport === 'oidc') {
  const token = await identity.getAccessToken();
} else {
  const isValid = await identity.cookieSessionValid?.();
}
```

### Proper Event Cleanup
```typescript
// Always unsubscribe from events
const unsubscribe = identity.onAuthStateChanged(callback);

// In component destruction
ngOnDestroy() {
  unsubscribe();
}
```

### Error Handling
```typescript
// Handle async operations properly
try {
  await identity.login();
} catch (error) {
  // Handle authentication errors
  console.error('Authentication failed:', error);
}
```
