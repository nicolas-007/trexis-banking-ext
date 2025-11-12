# Identity System Quick Reference

## Quick Setup

### 1. Install & Configure
```bash
npm install angular-auth-oidc-client
```

```typescript
// main.ts
import { provideIdentitySdk, identityAuthInterceptor } from '@treXis/platform/identity-shared-sdk';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptors([identityAuthInterceptor])),
    provideIdentitySdk({
      configUrl: '/assets/tenant-config.json',
      defaultIdp: 'entra_cookie'
    })
  ]
});
```

### 2. Configure Routes
```typescript
// app.routes.ts
import { CallbackComponent, authCanMatch, authCanActivate } from '@treXis/platform/identity-shared-sdk';

export const routes: Routes = [
  { path: 'auth/callback', component: CallbackComponent },
  { 
    path: '', 
    canMatch: [authCanMatch], 
    canActivate: [authCanActivate],
    loadChildren: () => import('./protected.routes')
  }
];
```

## Supported IDPs

| IDP | Name | Transport | Use Case |
|-----|------|-----------|----------|
| **Okta/Auth0** | `okta` | `oidc` | Development & OAuth2 |
| **Keycloak** | `keycloak` | `oidc` | Self-hosted identity |
| **Azure Entra (Token)** | `entra` | `oidc` | Enterprise SPA |
| **Azure Entra (Cookie)** | `entra_cookie` | `cookie` | Enterprise secure |
| **Transmit Security** | `transmit` | `oidc` | Modern CIAM |

## Common Usage Patterns

### Basic Authentication
```typescript
import { IdentityFacade } from '@treXis/platform/identity-shared-sdk';

@Component({...})
export class AuthComponent {
  private identity = inject(IdentityFacade);

  async login() {
    await this.identity.login({ redirectPath: '/dashboard' });
  }

  async logout() {
    await this.identity.logout();
  }

  switchIdp(idp: 'okta' | 'entra' | 'entra_cookie') {
    this.identity.withIdp(idp);
  }
}
```

### Check Authentication Status
```typescript
// Wait for initialization
await this.identity.initDone;

// Check if authenticated (works for both transports)
const isAuth = await this.identity.isAuthenticated();

// Get user info (OIDC only)
const user = await this.identity.getUser();

// Get tokens (OIDC only)
const accessToken = await this.identity.getAccessToken();
```

### Transport-Aware Code
```typescript
const transport = this.identity.getActiveTransport();

if (transport === 'oidc') {
  // Token-based flow
  const token = await this.identity.getAccessToken();
} else if (transport === 'cookie') {
  // Cookie-based flow
  const isValid = await this.identity.cookieSessionValid?.();
}
```

##  Configuration Templates

### OIDC Transport (Token-based)
```json
{
  "defaultIdp": "entra",
  "idps": {
    "entra": {
      "issuer": "https://login.microsoftonline.com/tenant-id/v2.0",
      "clientId": "your-client-id",
      "redirectUri": "{{origin}}/auth/callback",
      "scope": "openid profile email offline_access user.read",
      "transport": "oidc",
      "apiBase": "https://gateway.example.com"
    }
  }
}
```

### Cookie Transport (Secure)
```json
{
  "defaultIdp": "entra_cookie",
  "idps": {
    "entra_cookie": {
      "issuer": "https://login.microsoftonline.com/tenant-id/v2.0",
      "clientId": "your-client-id",
      "redirectUri": "{{origin}}/auth/callback",
      "scope": "openid profile email offline_access user.read",
      "transport": "cookie",
      "apiBase": "https://gateway.example.com",
      "cookie": {
        "attachBearerToApi": false
      }
    }
  }
}
```

## ️ Micro-Frontend Setup

### Federation Config
```javascript
// federation.config.js (Host & Remotes)
export default withNativeFederation({
  shared: {
    '@treXis/platform/identity-shared-sdk': { singleton: true },
    'angular-auth-oidc-client': { singleton: true },
    '@angular/core': { singleton: true },
    '@angular/common': { singleton: true },
    '@angular/router': { singleton: true }
  }
});
```

### Remote Usage
```typescript
// Remote component
export class RemoteComponent {
  private identity = (window as any).__treXis_identity_client__;

  async ngOnInit() {
    if (this.identity) {
      await this.identity.initDone;
      const isAuth = await this.identity.isAuthenticated();
    }
  }
}
```

##  Common Troubleshooting

### Issue: initDone never resolves
```typescript
// Debug initialization
console.log('Config URL:', window.__treXis_config_url__);
console.log('Identity client:', window.__treXis_identity_client__);
```

### Issue: Circular dependency error
```typescript
// Don't inject in interceptor
const identity = inject(IdentityFacade);

// Use global reference
const identity = (window as any).__treXis_identity_client__;
```

### Issue: Token validation failed
```json
// Add to IDP config for Azure Entra
{
  "disableRefreshIdTokenAuthTimeValidation": true,
  "maxIdTokenIatOffsetAllowedInSeconds": 600
}
```

### Issue: Cookie authentication not working
```typescript
// Check CSRF token
const csrf = identity.getCsrfToken();
console.log('CSRF Token:', csrf);

// Verify session
const isValid = await identity.cookieSessionValid();
```

## Key Files

- **Main Documentation**: [`docs/IDENTITY-SYSTEM.md`](../IDENTITY-SYSTEM.md)
- **Types**: `libs/platform/identity-shared-sdk/src/lib/types.ts`
- **Facade**: `libs/platform/identity-shared-sdk/src/lib/identity.facade.ts`
- **Guards**: `libs/platform/identity-shared-sdk/src/lib/auth.guard.ts`
- **Interceptor**: `libs/platform/identity-shared-sdk/src/lib/auth.interceptor.ts`
- **Callback**: `libs/platform/identity-shared-sdk/src/lib/callback.component.ts`

##  Transport Comparison

| Feature | OIDC Transport | Cookie Transport |
|---------|----------------|------------------|
| **Token Storage** | Browser memory | HttpOnly cookies |
| **API Auth** | `Authorization: Bearer` | `withCredentials: true` |
| **Security** | PKCE + JWT | PKCE + HttpOnly + CSRF |
| **Renewal** | Client-side refresh | Server-side refresh |
| **Cross-domain** | Headers | Cookies + CORS |
| **Best for** | SPAs, mobile | High-security, enterprise |

##  Pro Tips

- **Always wait for `initDone`** before checking auth status
- **Use both `canMatch` and `canActivate`** for complete route protection
- **Configure CORS properly** for cookie transport
- **Test with different IDPs** during development
- **Monitor network requests** to debug authentication flows
- **Use transport-aware code** when supporting both modes
- **Leverage BroadcastChannel** for cross-MFE auth synchronization
