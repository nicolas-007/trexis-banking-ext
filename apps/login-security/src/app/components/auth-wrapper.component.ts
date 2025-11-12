import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-wrapper',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`
})
export class AuthWrapperComponent implements OnInit, OnDestroy {
  
  constructor(private router: Router) {
    console.log('AuthWrapperComponent constructor called');
  }

  ngOnInit() {
    console.log('AuthWrapperComponent ngOnInit - setting up MFA listeners');
    this.setupMfaEventListeners();
  }

  ngOnDestroy() {
    console.log('AuthWrapperComponent ngOnDestroy - cleaning up MFA listeners');
    window.removeEventListener('trexis:mfa-required', this.handleMfaRequired as EventListener);
    window.removeEventListener('trexis:mfa-enter-code-requested', this.handleMfaEnterCodeRequested as EventListener);
  }

  private handleMfaRequired = (event: Event) => {
    console.log('MFA event received in AuthWrapperComponent:', event);
    const customEvent = event as CustomEvent;
    console.log('Event detail:', customEvent.detail);
    const { component, availableMethods, journeyStepId, response } = customEvent.detail;
    
    if (component === 'SelectMfaMethodPageComponent') {
      console.log('Navigating to MFA selection from AuthWrapper...');
      
      // Store MFA data in sessionStorage for the component to access
      sessionStorage.setItem('mfa-data', JSON.stringify({
        availableMethods,
        journeyStepId,
        response
      }));
      
      // Navigate to MFA selection page
      this.router.navigate(['/auth/select-mfa-method']).then(
        (success) => {
          console.log('AuthWrapper navigation success:', success);
          console.log('New route:', this.router.url);
        },
        (error) => {
          console.error('AuthWrapper navigation error:', error);
          // Try relative navigation as fallback
          this.router.navigate(['select-mfa-method']).then(
            (success) => console.log('AuthWrapper fallback navigation success:', success),
            (error) => console.error('AuthWrapper fallback navigation error:', error)
          );
        }
      );
    }
  };

  private handleMfaEnterCodeRequested = (event: Event) => {
    console.log('MFA enter code requested event received in AuthWrapperComponent:', event);
    const customEvent = event as CustomEvent;
    console.log('Event detail:', customEvent.detail);
    
    // Navigate to enter MFA code page
    this.router.navigate(['/auth/enter-mfa-code']).then(
      (success) => {
        console.log('AuthWrapper navigation to enter-mfa-code success:', success);
        console.log('New route:', this.router.url);
      },
      (error) => {
        console.error('AuthWrapper navigation to enter-mfa-code error:', error);
        // Try relative navigation as fallback
        this.router.navigate(['enter-mfa-code']).then(
          (success) => console.log('AuthWrapper enter-mfa-code fallback navigation success:', success),
          (error) => console.error('AuthWrapper enter-mfa-code fallback navigation error:', error)
        );
      }
    );
  };

  private setupMfaEventListeners() {
    console.log('Setting up MFA event listeners in AuthWrapper...');
    
    // Remove existing listeners if any
    window.removeEventListener('trexis:mfa-required', this.handleMfaRequired as EventListener);
    window.removeEventListener('trexis:mfa-enter-code-requested', this.handleMfaEnterCodeRequested as EventListener);
    
    // Add new listeners
    window.addEventListener('trexis:mfa-required', this.handleMfaRequired as EventListener);
    window.addEventListener('trexis:mfa-enter-code-requested', this.handleMfaEnterCodeRequested as EventListener);
    console.log('MFA event listeners registered in AuthWrapper');
  }
}
