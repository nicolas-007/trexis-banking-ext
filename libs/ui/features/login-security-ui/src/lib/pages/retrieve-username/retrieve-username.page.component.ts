import { Component, inject, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TxbRetrieveUsernameFormComponent, TxbRetrieveUsernamePayload, TxbLoginSecurityShellComponent } from '@trexis/ui-sdk';
import { IdentityFacade } from '@trexis/platform-identity-shared-sdk';

@Component({
  selector: 'txb-retrieve-username.page',
  imports: [CommonModule, FormsModule, RouterModule, TxbRetrieveUsernameFormComponent, TxbLoginSecurityShellComponent],
  templateUrl: './retrieve-username.page.component.html',
  styles: ``,
  encapsulation: ViewEncapsulation.None,
})
export class RetrieveUsernamePageComponent {
  
  constructor(private router: Router) {}
  private readonly identity = inject(IdentityFacade);

  isSubmitting = false;

  async onRetrieveUsername(payload: TxbRetrieveUsernamePayload) {
    this.isSubmitting = true;
    
    try {
      // Delegate end-to-end to identity (handles transmit credentials, DRS/MFA, success nav)
      await this.identity.handleTransmitJourneyRetrieveUsername(payload).then(username => {
        console.log('Retrieved username:', username);
        // You could navigate to a success page or show results
      });
    } catch (error: any) {
      // TODO: surface error to the user via toast/banner
      console.error('Error retrieving username:', error?.message || error);
    } finally {
      this.isSubmitting = false;
    }
  }

}
