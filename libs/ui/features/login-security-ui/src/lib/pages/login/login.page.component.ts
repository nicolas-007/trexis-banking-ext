import { Component, ViewEncapsulation, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TxbLoginFormComponent } from '@trexis/ui-sdk';
import { TxbLoginSecurityShellComponent } from '@tenant/ui-sdk-tenant';
import { IdentityFacade } from '@trexis/platform-identity-shared-sdk';
import { Router } from '@angular/router';

@Component({
  selector: 'txb-login.page',
  imports: [CommonModule, FormsModule, RouterModule, TxbLoginFormComponent, TxbLoginSecurityShellComponent],
  templateUrl: './login.page.component.html',
  styles: ``,
  encapsulation: ViewEncapsulation.None,
})
export class LoginPageComponent {
  private readonly identity = inject(IdentityFacade);
  private readonly router = inject(Router);

  isSubmitting = false;

  async onLogin(payload: { username: string; password: string }) {
    this.isSubmitting = true;
    
    try {
      // Delegate end-to-end to identity (handles transmit credentials, DRS/MFA, success nav)
      await this.identity.login({ 
        redirectPath: '/', 
        username: payload.username, 
        password: payload.password 
      });
    } catch (error: any) {
      if (typeof error?.message === 'string' && error.message.includes('MFA_REQUIRED')) {
        await this.handleMfaRequired(error);
      } else {
        // TODO: surface error to the user via toast/banner
        console.error('Login failed:', error?.message || error);
      }
    } finally {
      this.isSubmitting = false;
    }
  }

  onForgotPassword() {
    this.router.navigateByUrl('auth/forgot-credentials');
  }


  private async handleMfaRequired(_error: unknown) {
    // Route to MFA flow screen within this MFE
    await this.router.navigateByUrl('/select-mfa-method');
  }
}
