import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewEncapsulation
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';

// Reuse your atom (CVA input)
import { TxbFormFieldWLabelComponent } from '../form/field-with-label/txb-form-field-w-label.component';

export interface TxbLegalNameValue {
  firstName: string;
  lastName: string;
  businessName?: string;
}

@Component({
  selector: 'txb-legal-name-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TxbFormFieldWLabelComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="inline-flex flex-col items-center px-4 py-0 w-full">
      <div class="inline-flex flex-col items-start gap-6 py-4 w-full max-w-[358px]">
        <p class="text-xs text-text-primary">
          {{ helpText }}
        </p>

        <form [formGroup]="form" class="w-full space-y-4" (ngSubmit)="$event.preventDefault()">
          <!-- Personal Account: First & Last Name -->
          <ng-container *ngIf="accountCategory?.toUpperCase() !== 'BUSINESS'">
            <txb-form-field-w-label
              label="First Name"
              placeholder="First Name"
              formControlName="firstName"
            ></txb-form-field-w-label>

            <txb-form-field-w-label
              label="Last Name"
              placeholder="Last Name"
              formControlName="lastName"
            ></txb-form-field-w-label>
          </ng-container>

          <!-- Business Account: Organization Name -->
          <ng-container *ngIf="accountCategory?.toUpperCase() === 'BUSINESS'">
            <txb-form-field-w-label
              label="Organization Name"
              placeholder="Organization Name"
              formControlName="businessName"
            ></txb-form-field-w-label>
          </ng-container>
        </form>

        <p class="text-xs text-text-secondary w-full">
          {{ footerText }}
        </p>
      </div>
    </div>
  `
})
export class TxbLegalNameFormComponent implements OnInit, OnChanges, OnDestroy {
  /** Account category to determine which fields to show (PERSONAL or BUSINESS). */
  @Input() accountCategory: string | null = null;

  /** Prefill values (optional). Supports one-way @Input or two-way via outputs below. */
  @Input() firstName = '';
  @Input() lastName = '';
  @Input() businessName = '';

  /** Disable entire form (optional). */
  @Input() disabled = false;

  /** Copy (customizable). */
  @Input() helpText =
    `Tell us the legal name associated with the account. It will be used for verification purposes.`;

  /** Footer text below the form. */
  @Input() footerText =
    `This is the legal name associated with the account and will be used for verification`;

  /** Emits on any change (debounced by Angular's change stream cadence). */
  @Output() valueChange = new EventEmitter<TxbLegalNameValue>();
  /** Fine-grained changes (for two-way binding patterns if desired). */
  @Output() firstNameChange = new EventEmitter<string>();
  @Output() lastNameChange = new EventEmitter<string>();
  @Output() businessNameChange = new EventEmitter<string>();

  form = new FormGroup({
    firstName: new FormControl('', { nonNullable: true }),
    lastName: new FormControl('', { nonNullable: true }),
    businessName: new FormControl('', { nonNullable: true }),
  });

  private sub?: Subscription;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Initialize with @Input values
    this.form.patchValue({ 
      firstName: this.firstName, 
      lastName: this.lastName,
      businessName: this.businessName 
    }, { emitEvent: false });
    if (this.disabled) this.form.disable({ emitEvent: false });

    // Re-emit changes upward
    this.sub = this.form.valueChanges.subscribe(v => {
      const first = v.firstName ?? '';
      const last = v.lastName ?? '';
      const biz = v.businessName ?? '';
      this.valueChange.emit({ firstName: first, lastName: last, businessName: biz });
      // Emit granular changes only when they actually changed
      if (first !== this.firstName) this.firstNameChange.emit(first);
      if (last !== this.lastName) this.lastNameChange.emit(last);
      if (biz !== this.businessName) this.businessNameChange.emit(biz);
    });
  }

  ngOnChanges(ch: SimpleChanges): void {
    // Keep form in sync with new @Input values without looping back emit
    if (ch['firstName'] && !ch['firstName'].firstChange) {
      this.form.get('firstName')?.setValue(this.firstName, { emitEvent: false });
    }
    if (ch['lastName'] && !ch['lastName'].firstChange) {
      this.form.get('lastName')?.setValue(this.lastName, { emitEvent: false });
    }
    if (ch['businessName'] && !ch['businessName'].firstChange) {
      this.form.get('businessName')?.setValue(this.businessName, { emitEvent: false });
    }
    if (ch['disabled'] && !ch['disabled'].firstChange) {
      this.disabled ? this.form.disable({ emitEvent: false }) : this.form.enable({ emitEvent: false });
    }
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}


