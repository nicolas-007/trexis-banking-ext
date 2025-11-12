# Multi-IDP Identity System

A comprehensive authentication system supporting multiple identity providers with both OIDC token-based and cookie-based authentication flows.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Supported Identity Providers](#supported-identity-providers)
- [Authentication Transports](#authentication-transports)
- [Configuration](#configuration)
- [Installation](#installation)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Guards and Interceptors](#guards-and-interceptors)
- [Micro-Frontend Integration](#micro-frontend-integration)
- [Troubleshooting](#troubleshooting)

> **Need a quick start?** See the [Identity Quick Reference](../IDENTITY-QUICK-REFERENCE.md) for common patterns and troubleshooting.

## Overview

The Identity System provides a unified facade for authentication across multiple identity providers, supporting both traditional OIDC token flows and modern cookie-based authentication. It's designed for micro-frontend architectures with Native Federation sharing.

### Key Features

- **Multi-IDP Support**: Okta/Auth0, Keycloak, Azure Entra, Transmit Security
- **Dual Transport Modes**: OIDC tokens (`'oidc'`) and HttpOnly cookies (`'cookie'`)
- **Runtime IDP Switching**: Change identity providers dynamically
- **Micro-Frontend Ready**: Shared as singleton across host and remote applications
- **Type-Safe**: Full TypeScript support with comprehensive interfaces
- **Auto-Refresh**: Automatic token/session renewal
- **Route Protection**: Built-in guards for protected routes
- **HTTP Interception**: Automatic credential attachment

## Architecture

```mermaid
graph TB
    subgraph "Host Application"
        H[Host App] --> IF[IdentityFacade]
    end
    
    subgraph "Remote Applications"
        R1[Remote 1] --> IF
        R2[Remote 2] --> IF
    end
    
    subgraph "Identity SDK"
        IF --> OL[OIDC Library]
        IF --> HC[HTTP Client]
        IF --> TC[Tenant Config]
    end
    
    subgraph "Identity Providers"
        OL --> OKTA[Okta/Auth0]
        OL --> KC[Keycloak]
        OL --> AE[Azure Entra]
        HC --> AEC[Azure Entra Cookie]
        OL --> TS[Transmit Security]
    end
    
    subgraph "Backend Services"
        HC --> API[Gateway API]
        AEC --> AUTH[Auth Service]
    end
```

## Supported Identity Providers

| Provider | IDP Name | Transport | Description |
|----------|----------|-----------|-------------|
| **Okta/Auth0** | `okta` | `oidc` | OAuth2/OIDC with JWT tokens |
| **Keycloak** | `keycloak` | `oidc` | Open-source identity management |
| **Azure Entra (Bearer)** | `entra` | `oidc` | Microsoft identity with JWT tokens |
| **Azure Entra (Cookie)** | `entra_cookie` | `cookie` | Microsoft identity with HttpOnly cookies |
| **Transmit Security** | `transmit` | `oidc` | CIAM platform with OIDC |

## Authentication Transports

### OIDC Transport (`'oidc'`)

**Traditional SPA authentication using JWT tokens:**

- **Token Storage**: Browser memory (not localStorage)
- **API Authentication**: `Authorization: Bearer <token>` headers
- **Session Management**: Client-side with refresh tokens
- **Security**: PKCE-protected authorization code flow
- **Renewal**: Automatic silent renewal via refresh tokens

### Cookie Transport (`'cookie'`)

**Modern secure authentication using HttpOnly cookies:**

- **Token Storage**: Server-managed HttpOnly cookies
- **API Authentication**: Automatic cookie attachment with `withCredentials: true`
- **Session Management**: Backend-controlled with CSRF protection
- **Security**: PKCE + HttpOnly + SameSite + CSRF tokens
- **Renewal**: Server-side refresh with client-side timer

## Configuration

### Tenant Configuration Structure

Create tenant configuration files in your app's `/public/assets/` directory:

```json
{
  "tenant": "example-tenant",
  "defaultIdp": "entra_cookie",
  "idps": {
    "okta": {
      "issuer": "https://your-domain.auth0.com",
      "clientId": "your-client-id",
      "redirectUri": "{{origin}}/auth/callback",
      "postLogoutRedirectUri": "{{origin}}/",
      "scope": "openid profile email offline_access",
      "transport": "oidc",
      "customAuthParams": {
        "audience": "https://your-domain.auth0.com/api/v2/"
      },
      "apiBase": "https://gateway.example.com"
    },
    "keycloak": {
      "issuer": "https://keycloak.example.com/realms/your-realm",
      "clientId": "your-client-id",
      "redirectUri": "{{origin}}/auth/callback",
      "postLogoutRedirectUri": "{{origin}}/",
      "scope": "openid profile email offline_access",
      "transport": "oidc",
      "apiBase": "https://gateway.example.com"
    },
    "entra": {
      "issuer": "https://login.microsoftonline.com/tenant-id/v2.0",
      "clientId": "your-client-id",
      "redirectUri": "{{origin}}/auth/callback",
      "postLogoutRedirectUri": "{{origin}}/",
      "scope": "openid profile email offline_access user.read api://client-id/scope",
      "transport": "oidc",
      "apiBase": "https://gateway.example.com"
    },
    "entra_cookie": {
      "issuer": "https://login.microsoftonline.com/tenant-id/v2.0",
      "clientId": "your-client-id",
      "redirectUri": "{{origin}}/auth/callback",
      "postLogoutRedirectUri": "{{origin}}/",
      "scope": "openid profile email offline_access user.read api://client-id/scope",
      "transport": "cookie",
      "apiBase": "https://gateway.example.com",
      "cookie": {
        "callbackPath": "/auth/callback",
        "refreshPath": "/auth/refresh",
        "attachBearerToApi": false
      }
    },
    "transmit": {
      "issuer": "https://api.transmitsecurity.io/cis",
      "clientId": "your-client-id",
      "redirectUri": "{{origin}}/auth/callback",
      "postLogoutRedirectUri": "{{origin}}/",
      "scope": "openid profile email offline_access",
      "transport": "oidc",
      "customAuthParams": {
        "prompt": "consent"
      },
      "apiBase": "https://gateway.example.com"
    }
  }
}
```

### Configuration Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `tenant` | string | No | Tenant identifier for multi-tenancy |
| `defaultIdp` | IdpName | Yes | Default identity provider to use |
| `idps` | object | Yes | Identity provider configurations |
| `issuer` | string | Yes | OIDC issuer URL |
| `clientId` | string | Yes | OAuth2 client identifier |
| `redirectUri` | string | Yes | OAuth2 redirect URI (supports `{{origin}}` placeholder) |
| `postLogoutRedirectUri` | string | No | Post-logout redirect URI |
| `scope` | string | No | OAuth2 scopes (default: "openid profile email offline_access") |
| `transport` | AuthTransport | No | Authentication transport (`'oidc'` or `'cookie'`) |
| `customAuthParams` | object | No | Additional authorization parameters |
| `customTokenParams` | object | No | Additional token request parameters |
| `apiBase` | string | No | Base URL for API requests |
| `cookie.callbackPath` | string | No | Cookie callback endpoint path |
| `cookie.refreshPath` | string | No | Cookie refresh endpoint path |
| `cookie.attachBearerToApi` | boolean | No | Whether to attach Bearer tokens in cookie mode |

## Installation

### 1. Install Dependencies

```bash
npm install angular-auth-oidc-client
```

### 2. Configure Application

**main.ts**
```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { 
  provideIdentitySdk, 
  identityAuthInterceptor 
} from '@treXis/platform/identity-shared-sdk';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([identityAuthInterceptor])),
    provideIdentitySdk({
      configUrl: '/assets/tenant-config.json',
      defaultIdp: 'entra_cookie'
    })
  ]
});
```

### 3. Configure Routes

**app.routes.ts**
```typescript
import { Routes } from '@angular/router';
import { 
  CallbackComponent, 
  authCanMatch, 
  authCanActivate 
} from '@treXis/platform/identity-shared-sdk';

export const routes: Routes = [
  // Public callback route
  { 
    path: 'auth/callback', 
    component: CallbackComponent 
  },
  
  // Protected routes
  { 
    path: '', 
    canMatch: [authCanMatch], 
    canActivate: [authCanActivate],
    loadChildren: () => import('./protected/protected.routes').then(m => m.PROTECTED_ROUTES)
  },
  
  // Fallback
  { 
    path: '**', 
    redirectTo: '' 
  }
];
```

## Usage

### Basic Authentication

```typescript
import { Component, inject } from '@angular/core';
import { IdentityFacade } from '@treXis/platform/identity-shared-sdk';

@Component({
  selector: 'app-auth-demo',
  template: `
    <div>
      <h2>Authentication Demo</h2>
      
      <!-- IDP Selection -->
      <div class="idp-selection">
        <button (click)="switchIdp('okta')">Okta/Auth0</button>
        <button (click)="switchIdp('keycloak')">Keycloak</button>
        <button (click)="switchIdp('entra')">Azure Entra (Token)</button>
        <button (click)="switchIdp('entra_cookie')">Azure Entra (Cookie)</button>
        <button (click)="switchIdp('transmit')">Transmit Security</button>
      </div>
      
      <!-- Auth Actions -->
      <div class="auth-actions">
        <button (click)="login()">Login</button>
        <button (click)="logout()">Logout</button>
      </div>
      
      <!-- User Info -->
      <div class="user-info" *ngIf="user">
        <h3>User Information</h3>
        <pre>{{ user | json }}</pre>
      </div>
      
      <!-- Transport Info -->
      <div class="transport-info">
        <p>Current IDP: {{ currentIdp }}</p>
        <p>Transport: {{ transport }}</p>
        <p>Authenticated: {{ isAuthenticated }}</p>
      </div>
    </div>
  `
})
export class AuthDemoComponent {
  private identity = inject(IdentityFacade);
  
  currentIdp = this.identity.currentIdp();
  transport = this.identity.getActiveTransport();
  isAuthenticated = false;
  user: any = null;

  async ngOnInit() {
    await this.identity.initDone;
    this.updateAuthState();
    
    // Listen for auth state changes
    this.identity.onAuthStateChanged(({ idp, authenticated }) => {
      this.currentIdp = idp;
      this.isAuthenticated = authenticated;
      this.updateAuthState();
    });
  }

  switchIdp(idp: 'okta' | 'keycloak' | 'entra' | 'entra_cookie' | 'transmit') {
    this.identity.withIdp(idp);
    this.currentIdp = idp;
    this.transport = this.identity.getActiveTransport();
    this.updateAuthState();
  }

  async login() {
    await this.identity.login({
      redirectPath: window.location.pathname + window.location.search
    });
  }

  async logout() {
    await this.identity.logout();
    this.user = null;
    this.isAuthenticated = false;
  }

  private async updateAuthState() {
    this.isAuthenticated = await this.identity.isAuthenticated();
    if (this.isAuthenticated) {
      this.user = await this.identity.getUser();
    }
  }
}
```

### Advanced Usage

#### Custom Login Options

```typescript
// Login with specific prompt
await identity.login({ 
  prompt: 'login',  // Force re-authentication
  redirectPath: '/dashboard' 
});

// Login with consent prompt (useful for Transmit Security)
await identity.login({ 
  prompt: 'consent',
  redirectPath: '/profile' 
});
```

#### Token Management

```typescript
// Get access token (OIDC transport only)
const accessToken = await identity.getAccessToken();

// Get ID token (OIDC transport only)  
const idToken = await identity.getIdToken();

// Get user information
const user = await identity.getUser<CustomUserType>();

// Check authentication status (works for both transports)
const isAuth = await identity.isAuthenticated();
```

#### Transport-Specific Operations

```typescript
// Check current transport
const transport = identity.getActiveTransport();

if (transport === 'cookie') {
  // Cookie-specific operations
  const isValid = await identity.cookieSessionValid?.();
  const csrf = identity.getCsrfToken?.();
} else {
  // OIDC-specific operations
  const token = await identity.getAccessToken();
}
```

## API Reference

> **For detailed API documentation with method signatures and examples, see [IDENTITY-API.md](../IDENTITY-API.md)**

### IdentityClient Interface

```typescript
interface IdentityClient {
  // Initialization
  initDone: Promise<void>;
  
  // IDP Management
  withIdp(idp: IdpName): IdentityClient;
  currentIdp(): IdpName;
  
  // Authentication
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
  
  // Events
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

// Auth State Change Callback
type AuthStateCallback = (event: { 
  idp: IdpName; 
  authenticated: boolean; 
}) => void;
```

## Guards and Interceptors

### Route Guards

The system provides two complementary guards:

#### authCanMatch
- **Purpose**: Prevents route matching and lazy loading for unauthenticated users
- **Benefit**: Protects code splitting and prevents unauthorized bundle downloads
- **Usage**: Apply to route configurations with lazy-loaded children

#### authCanActivate  
- **Purpose**: Prevents navigation to routes for unauthenticated users
- **Benefit**: Handles direct navigation and programmatic routing
- **Usage**: Apply to individual routes or route groups

```typescript
const routes: Routes = [
  {
    path: 'protected',
    canMatch: [authCanMatch],        // Prevents lazy loading
    canActivate: [authCanActivate],  // Prevents navigation
    loadChildren: () => import('./protected/protected.routes')
  }
];
```

### HTTP Interceptor

The `identityAuthInterceptor` automatically handles credential attachment:

#### OIDC Transport
- Attaches `Authorization: Bearer <token>` headers
- Skips auth endpoints (`/auth/callback`, `/auth/refresh`)
- Only attaches tokens to configured API bases

#### Cookie Transport
- Sets `withCredentials: true` for cross-origin requests
- Always sends cookies to API and auth endpoints
- Optionally attaches Bearer tokens (configurable via `attachBearerToApi`)

```typescript
// Interceptor behavior
if (transport === 'oidc') {
  // Add Bearer token to API requests
  headers['Authorization'] = `Bearer ${token}`;
} else if (transport === 'cookie') {
  // Enable cookie sending
  options.withCredentials = true;
  
  // Optionally add Bearer token
  if (config.attachBearerToApi && token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
}
```

## Micro-Frontend Integration

### Native Federation Configuration

Share the Identity SDK as a singleton across all micro-frontends:

**federation.config.js** (Host & Remotes)
```javascript
import { withNativeFederation } from '@angular-architects/native-federation/webpack';

export default withNativeFederation({
  name: 'your-app-name',
  
  shared: {
    '@treXis/platform/identity-shared-sdk': { 
      singleton: true, 
      strictVersion: false 
    },
    'angular-auth-oidc-client': { 
      singleton: true, 
      strictVersion: false 
    },
    '@angular/core': { 
      singleton: true, 
      strictVersion: true, 
      requiredVersion: 'auto' 
    },
    '@angular/common': { 
      singleton: true, 
      strictVersion: true, 
      requiredVersion: 'auto' 
    },
    '@angular/router': { 
      singleton: true, 
      strictVersion: true, 
      requiredVersion: 'auto' 
    },
    'rxjs': { 
      singleton: true, 
      strictVersion: false 
    }
  }
});
```

### Remote Application Usage

Remotes can access the identity client without providers:

```typescript
// Remote component
import { Component } from '@angular/core';

@Component({
  selector: 'remote-auth-aware',
  template: `
    <div *ngIf="isAuthenticated">
      <p>Welcome, {{ user?.name }}!</p>
      <button (click)="logout()">Logout</button>
    </div>
    <div *ngIf="!isAuthenticated">
      <button (click)="login()">Login</button>
    </div>
  `
})
export class RemoteAuthAwareComponent {
  private identity = (window as any).__treXis_identity_client__;
  
  isAuthenticated = false;
  user: any = null;

  async ngOnInit() {
    if (this.identity) {
      await this.identity.initDone;
      this.isAuthenticated = await this.identity.isAuthenticated();
      if (this.isAuthenticated) {
        this.user = await this.identity.getUser();
      }
      
      // Listen for auth changes across MFEs
      this.identity.onAuthStateChanged(({ authenticated }) => {
        this.isAuthenticated = authenticated;
        if (authenticated) {
          this.updateUser();
        } else {
          this.user = null;
        }
      });
    }
  }

  async login() {
    await this.identity?.login();
  }

  async logout() {
    await this.identity?.logout();
  }

  private async updateUser() {
    this.user = await this.identity?.getUser();
  }
}
```

### Cross-MFE Communication

The system uses `BroadcastChannel` for cross-MFE auth state synchronization:

```typescript
// Automatic broadcast on auth state changes
this.identity.onAuthStateChanged(({ idp, authenticated }) => {
  // This event is automatically broadcast to all MFEs
  console.log(`Auth state changed: ${idp} - ${authenticated}`);
});

// Manual listening in remotes
const channel = new BroadcastChannel('treXis-auth');
channel.addEventListener('message', ({ data }) => {
  console.log('Auth state from another MFE:', data);
  // Update local state accordingly
});
```

## Troubleshooting

### Common Issues

#### 1. "initDone never resolves"

**Symptoms**: Guards hang indefinitely, app doesn't initialize
**Causes**: 
- Tenant config not loading
- OIDC library not initializing
- Cookie transport not properly detected

**Solutions**:
```typescript
// Check config loading
console.log('Config URL:', window.__treXis_config_url__);

// Verify facade initialization
console.log('Identity client:', window.__treXis_identity_client__);

// Check transport detection
const identity = window.__treXis_identity_client__;
console.log('Transport:', identity?.getActiveTransport());
```

#### 2. "Circular dependency in DI detected"

**Symptoms**: Angular DI error during app bootstrap
**Cause**: Interceptor trying to inject `IdentityFacade` while it depends on `HttpClient`

**Solution**: Interceptor uses global window object instead of DI:
```typescript
// Correct approach
const identity = (window as any).__treXis_identity_client__;

// Causes circular dependency  
const identity = inject(IdentityFacade);
```

#### 3. "Token validation failed"

**Symptoms**: OIDC library resets tokens, authentication fails
**Causes**:
- Clock skew between client and server
- Invalid token configuration
- Incorrect issuer URL

**Solutions**:
```json
// Adjust validation settings for Azure Entra
{
  "disableRefreshIdTokenAuthTimeValidation": true,
  "maxIdTokenIatOffsetAllowedInSeconds": 600,
  "logLevel": "Debug"
}
```

#### 4. "Cookie session not working"

**Symptoms**: Cookie authentication fails, CSRF errors
**Causes**:
- Missing `withCredentials: true`
- Incorrect CORS configuration
- CSRF token not properly managed

**Solutions**:
```typescript
// Ensure interceptor sets credentials
withCredentials: true

// Check CSRF token
const csrf = identity.getCsrfToken();
console.log('CSRF Token:', csrf);

// Verify cookie refresh
await identity.cookieSessionValid();
```

#### 5. "Guards not working in remotes"

**Symptoms**: Remote MFEs can't access protected routes
**Causes**:
- Identity SDK not shared as singleton
- Guards not properly imported
- Global identity client not available

**Solutions**:
```typescript
// Check global availability
console.log('Global identity:', window.__treXis_identity_client__);

// Verify federation sharing
// Ensure identity-shared-sdk is marked as singleton: true

// Import guards in remote routes
import { authCanMatch, authCanActivate } from '@treXis/platform/identity-shared-sdk';
```

### Debug Mode

Enable detailed logging:

```typescript
// Set debug mode in tenant config
{
  "debug": true,
  "idps": {
    "entra": {
      "logLevel": "Debug"  // OIDC library debug
    }
  }
}
```

### Network Debugging

Monitor authentication flows:

```bash
# Check config loading
curl -v https://your-app.com/assets/tenant-config.json

# Verify CORS headers
curl -v -H "Origin: https://your-app.com" https://your-api.com/auth/refresh

# Test cookie authentication
curl -v -b "session=..." -H "X-CSRF-Token: ..." https://your-api.com/api/user
```

### Performance Monitoring

Track authentication performance:

```typescript
// Monitor initialization time
const start = performance.now();
await identity.initDone;
console.log(`Identity init took: ${performance.now() - start}ms`);

// Monitor login flow
const loginStart = performance.now();
await identity.login();
console.log(`Login flow took: ${performance.now() - loginStart}ms`);
```

## Security Considerations

### OIDC Transport Security
- **PKCE**: All flows use Proof Key for Code Exchange
- **Secure Storage**: Tokens stored in memory, not localStorage
- **Automatic Refresh**: Silent token renewal prevents expiration
- **Secure Defaults**: Appropriate scopes and validation settings

### Cookie Transport Security  
- **HttpOnly**: Cookies not accessible via JavaScript
- **SameSite**: CSRF protection via cookie attributes
- **CSRF Tokens**: Additional CSRF protection for API calls
- **Secure**: HTTPS-only cookie transmission
- **TTL Management**: Server-controlled session expiration

### General Security
- **Origin Validation**: Redirect URIs validated by IDPs
- **State Parameters**: CSRF protection in OAuth flows
- **Nonce Validation**: Replay attack prevention
- **Audience Validation**: Token audience claims verified
- **Issuer Validation**: Token issuer claims verified

---

## Support

For additional support:
- Check the [troubleshooting section](#troubleshooting)
- Review the [API reference](#api-reference)
- Examine console logs for detailed error information
- Verify network requests in browser developer tools

The Identity System is designed to be robust and self-healing, with extensive logging and error handling to help diagnose issues quickly.
