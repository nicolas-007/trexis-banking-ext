import { Component, inject, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TxbForgotPasswordFormComponent, TxbForgotPasswordPayload, TxbLoginSecurityShellComponent } from '@trexis/ui-sdk';
import { IdentityFacade } from '@trexis/platform-identity-shared-sdk';

@Component({
  selector: 'txb-forgot-password.page',
  imports: [CommonModule, FormsModule, RouterModule, TxbForgotPasswordFormComponent, TxbLoginSecurityShellComponent],
  templateUrl: './forgot-password.page.component.html',
  styles: ``,
  encapsulation: ViewEncapsulation.None,
})
export class ForgotPasswordPageComponent {
  constructor(private router: Router) {}
  private readonly identity = inject(IdentityFacade);

  async onForgotPassword(payload: TxbForgotPasswordPayload) {
    try {
      await this.identity.handleTransmitJourneyGenerateResetPasswordLink(payload);
      // Navigate to confirmation page or show success message
      //this.router.navigate(['/auth/forgot-password-confirmation']);
    } catch (error: any) {
      console.error('Error during forgot password process:', error);
    }
  }

}
