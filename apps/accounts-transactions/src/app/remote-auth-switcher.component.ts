import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import type { IdentityClient, IdpName } from '@trexis/platform-identity-shared-sdk';

@Component({
  standalone: true,
  selector: 'remote-auth-switcher',
  imports: [CommonModule],
  template: `
    <div class="auth-switcher">
      <h3>Authentication Demo</h3>
      <div class="idp-buttons">
        <button (click)="switch('okta')" [class.active]="currentIdp === 'okta'">
          Okta (Auth0 dev)
        </button>
        <button (click)="switch('keycloak')" [class.active]="currentIdp === 'keycloak'">
          Keycloak
        </button>
        <button (click)="switch('entra')" [class.active]="currentIdp === 'entra'">
          Entra
        </button>
        <button (click)="switch('transmit')" [class.active]="currentIdp === 'transmit'">
          Transmit
        </button>
      </div>
      <div class="auth-actions">
        <button (click)="login()" class="primary">Login</button>
        <button (click)="logout()" class="secondary">Logout</button>
        <button (click)="checkAuth()" class="info">Check Auth</button>
      </div>
      <div class="auth-status" *ngIf="status">
        <strong>Status:</strong> {{ status }}
      </div>
    </div>
  `,
  styles: [`
    .auth-switcher {
      background: var(--ds-surface-0, #fff);
      border: 1px solid var(--ds-border-subtle, #e5e7eb);
      border-radius: var(--ds-radius-md, 12px);
      padding: 1rem;
      margin: 1rem 0;
    }
    .auth-switcher h3 {
      margin: 0 0 1rem 0;
      color: var(--ds-text-primary, #111827);
    }
    .idp-buttons, .auth-actions {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }
    .idp-buttons button, .auth-actions button {
      padding: 0.5rem 1rem;
      border-radius: 6px;
      border: 1px solid var(--ds-border-subtle, #e5e7eb);
      background: var(--ds-surface-0, #fff);
      color: var(--ds-text-primary, #111827);
      cursor: pointer;
      font-size: 0.875rem;
    }
    .idp-buttons button:hover, .auth-actions button:hover {
      background: var(--ds-surface-50, #f9fafb);
    }
    .idp-buttons button.active {
      background: var(--ds-brand-500, #0a2e3c);
      color: white;
      border-color: var(--ds-brand-500, #0a2e3c);
    }
    .auth-actions .primary {
      background: var(--ds-brand-500, #0a2e3c);
      color: white;
      border-color: var(--ds-brand-500, #0a2e3c);
    }
    .auth-actions .secondary {
      background: var(--ds-text-secondary, #6b7280);
      color: white;
      border-color: var(--ds-text-secondary, #6b7280);
    }
    .auth-actions .info {
      background: var(--ds-accent-500, #009fb7);
      color: white;
      border-color: var(--ds-accent-500, #009fb7);
    }
    .auth-status {
      padding: 0.75rem;
      background: var(--ds-surface-50, #f9fafb);
      border-radius: 6px;
      color: var(--ds-text-primary, #111827);
      font-size: 0.875rem;
    }
  `]
})
export class RemoteAuthSwitcherComponent {
  private id = (window as any).__trexis_identity_client__ as IdentityClient;
  currentIdp: IdpName = 'okta';
  status = '';

  constructor() {
    if (this.id) {
      this.currentIdp = this.id.currentIdp();
    }
  }

  switch(idp: IdpName) {
    if (this.id) {
      this.id.withIdp(idp);
      this.currentIdp = idp;
      this.status = `Switched to ${idp}`;
    } else {
      this.status = 'Identity client not available';
    }
  }

  async login() {
    if (this.id) {
      try {
        await this.id.login({ redirectPath: location.pathname + location.search });
        this.status = 'Login initiated...';
      } catch (error) {
        this.status = `Login error: ${error}`;
      }
    } else {
      this.status = 'Identity client not available';
    }
  }

  async logout() {
    if (this.id) {
      try {
        await this.id.logout();
        this.status = 'Logged out successfully';
      } catch (error) {
        this.status = `Logout error: ${error}`;
      }
    } else {
      this.status = 'Identity client not available';
    }
  }

  async checkAuth() {
    if (this.id) {
      try {
        const isAuth = await this.id.isAuthenticated();
        const token = await this.id.getAccessToken();
        this.status = `Authenticated: ${isAuth}, Token: ${token ? 'Present' : 'None'}`;
      } catch (error) {
        this.status = `Auth check error: ${error}`;
      }
    } else {
      this.status = 'Identity client not available';
    }
  }
}





