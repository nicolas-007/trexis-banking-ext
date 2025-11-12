import { Component, inject, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TxbForgotCredentialsFormComponent, TxbForgotCredentialsPayload, TxbLoginSecurityShellComponent } from '@trexis/ui-sdk';
import { IdentityFacade } from '@trexis/platform-identity-shared-sdk';

@Component({
  selector: 'txb-forgot-credentials.page',
  imports: [CommonModule, FormsModule, RouterModule, TxbForgotCredentialsFormComponent, TxbLoginSecurityShellComponent],
  templateUrl: './forgot-credentials.page.component.html',
  styles: ``,
  encapsulation: ViewEncapsulation.None,
})
export class ForgotCredentialsPageComponent {
  constructor(private router: Router) { }
  private readonly identity = inject(IdentityFacade);

  isSubmitting = false;

  async onForgotCredentials(payload: TxbForgotCredentialsPayload) {
    this.isSubmitting = true;
    
    try {
      // Delegate end-to-end to identity (handles transmit credentials, DRS/MFA, success nav)
      await this.identity.handleTransmitJourneyForgotCredentials(payload.option).then(journeyStepId => {
        if (journeyStepId == 'username_and_phone') {
          this.router.navigate(['/auth/forgot-password']);
        }
        if (journeyStepId == 'forgot_username') {
          this.router.navigate(['/auth/retrieve-username']);
        }
      });
    } catch (error: any) {
      // TODO: surface error to the user via toast/banner
      console.error('Forgot credentials failed:', error?.message || error);
    } finally {
      this.isSubmitting = false;
    }
  }
}
