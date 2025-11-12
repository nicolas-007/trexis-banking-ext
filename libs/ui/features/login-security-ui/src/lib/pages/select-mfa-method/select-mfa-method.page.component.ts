import { Component, Input, ViewEncapsulation, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TxbSelectMfaMethodFormComponent, TxbSelectMfaMethodPayload, RadioOption, TxbLoginSecurityShellComponent } from '@trexis/ui-sdk';
import { IdentityFacade } from '@trexis/platform-identity-shared-sdk';

@Component({
  selector: 'txb-select-mfa-method.page',
  imports: [CommonModule, FormsModule, RouterModule, TxbSelectMfaMethodFormComponent, TxbLoginSecurityShellComponent],
  templateUrl: './select-mfa-method.page.component.html',
  styles: ``,
  encapsulation: ViewEncapsulation.None,
})
export class SelectMfaMethodPageComponent implements OnInit {
  @Input() otpOptions: any = {};

  isSubmitting = false;

  constructor(
    private router: Router,
    private identityFacade: IdentityFacade
  ) { }

  mfaOptions: RadioOption[] = [
    { label: 'Text to ***-***-1234', value: 'text' },
    { label: 'Voice to ***-***-1234', value: 'voice' }
  ];

  ngOnInit() {
    // Load MFA data from sessionStorage if available
    const mfaDataStr = sessionStorage.getItem('mfa-data');
    if (mfaDataStr) {
      try {
        const mfaData = JSON.parse(mfaDataStr);
        // Use the MFA data to populate available methods
        if (mfaData.availableMethods) {
          const data = this.formatContactOptions(mfaData.availableMethods);
          this.mfaOptions = data.map(option => ({
            label: option.name,
            value: option.type
          }));
        }

        // Store the response data for later use
        this.otpOptions = mfaData;
      } catch (error) {
        console.error('Error parsing MFA data from sessionStorage:', error);
      }
    } else {
      //TODO throw error do not use mock data
      console.log('No MFA data found in sessionStorage, using mock data');
    }
  }

  async onSelectMfaMethod(payload: TxbSelectMfaMethodPayload) {
    this.isSubmitting = true;
    
    try {
      console.log('Page Component - Received MFA method selection:', payload.method);

      // Use the identity facade to complete MFA selection
      await this.identityFacade.completeMfaSelection({
        method: payload.method
      });
      
      console.log('MFA method selection completed successfully');
      // The identity facade will emit the completion event
      // The authentication flow will continue automatically
    } catch (error: any) {
      console.error('MFA method selection failed:', error);
      // Handle error - could show error message to user
    } finally {
      this.isSubmitting = false;
    }
  }

  formatContactOptions = (contactInfo: { [key: string]: string }): { name: string; key: string, type: string }[] =>
    Object.entries(contactInfo)
      .map(([key, value], index) => {
        if (key === 'email' || key === 'phone_number') {
          const isPhoneNumber = key === 'phone_number';
          const label = isPhoneNumber ? `Text to ${value}` : `Email to ${value}`;
          return {
            name: label,
            key: (index + 1).toString(),
            type: isPhoneNumber ? 'sms_otp' : 'email_otp',
          };
        }
        return null;
      })
      .filter((option): option is { name: string; key: string, type: string } => option !== null);
}
