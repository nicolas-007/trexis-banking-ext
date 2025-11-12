import { Component, ViewEncapsulation, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TxbEnterMfaCodeFormComponent, TxbEnterMfaCodePayload, TxbLoginSecurityShellComponent } from '@trexis/ui-sdk';
import { IdentityFacade } from '@trexis/platform-identity-shared-sdk';

@Component({
  selector: 'txb-enter-mfa-code.page',
  imports: [CommonModule, FormsModule, RouterModule, TxbEnterMfaCodeFormComponent, TxbLoginSecurityShellComponent],
  templateUrl: './enter-mfa-code.page.component.html',
  styles: ``,
  encapsulation: ViewEncapsulation.None,
})
export class EnterMfaCodePageComponent {
  private readonly identity = inject(IdentityFacade);
  
  isSubmitting = false;
  
  async onEnterMfaCode(payload: TxbEnterMfaCodePayload) {
    this.isSubmitting = true;
    
    try {
      await this.identity.completeMfaCodeEntry(payload.code);
    } catch (error: any) {
      console.error('Error during MFA code submission process:', error);
    } finally {
      this.isSubmitting = false;
    }
  }
}
