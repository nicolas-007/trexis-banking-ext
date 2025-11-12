import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { TxbKeyValueListComponent, TxbKvRow } from '../../molecules/lists/txb-keyvalue-list.component';
import { TxbCheckboxComponent } from '../../atoms/checkbox/txb-checkbox.component';

@Component({
  selector: 'txb-review-consents-frame',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TxbKeyValueListComponent, TxbCheckboxComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="flex flex-col items-center gap-6 p-4 w-full">
      <div class="w-full">
        <txb-keyvalue-list
          [rows]="rows()"
          (edit)="onEdit($event)"
        ></txb-keyvalue-list>
      </div>

      <p class="w-full text-xs text-text-secondary">
        {{ disclaimerText }}
      </p>

      <ng-container *ngIf="consentRequired">
        <ng-container *ngIf="disclosureItems && disclosureItems.length > 0; else baseConsents">
          <div *ngFor="let item of disclosureItems; let i = index" class="w-full mb-2">
            <txb-checkbox [formControl]="getConsentControl(i)">
              <span [innerHTML]="linkifyText(item)"></span>
            </txb-checkbox>
          </div>
        </ng-container>
        <ng-template #baseConsents>
          <div class="w-full mb-2">
            <txb-checkbox [formControl]="termsControl">
              <span>{{ termsLabel || defaultTermsLabel }}</span>
            </txb-checkbox>
          </div>
          <div class="w-full mb-2">
            <txb-checkbox [formControl]="agreementControl">
              <span>{{ agreementLabel || defaultAgreementLabel }}</span>
            </txb-checkbox>
          </div>
        </ng-template>
      </ng-container>
    </div>
  `
})
export class TxbReviewConsentsFrameComponent {
  @Input({ required: true }) toControl!: FormControl<string | null>;
  @Input({ required: true }) fromControl!: FormControl<string | null>;
  @Input({ required: true }) amountControl!: FormControl<string | number | null>;
  @Input({ required: true }) dateControl!: FormControl<string | Date | null>;
  @Input({ required: true }) memoControl!: FormControl<string | null>;
  @Input({ required: true }) termsControl!: FormControl<boolean | null>;
  @Input({ required: true }) agreementControl!: FormControl<boolean | null>;

  // Optional pretty labels for display instead of raw IDs
  @Input() toLabel?: string | null;
  @Input() fromLabel?: string | null;

  // Optional consent checkbox labels
  @Input() termsLabel?: string | null;
  @Input() agreementLabel?: string | null;

  // Dynamic consent rendering
  @Input() consentRequired = false;
  @Input() disclosureItems: string[] = [];
  @Input() consentControls: FormControl[] = [];

  // Optional preview labels for amount/date
  @Input() amountLabel?: string | null;
  @Input() dateLabel?: string | null;
  @Input() currencyCode: string = 'USD';

  // Optional manual account detail rows (for external/manual entry)
  @Input() accountTypeLabel?: string | null;
  @Input() nameLabel?: string | null;
  @Input() routingNumberLabel?: string | null;
  @Input() accountNumberLabel?: string | null;

  @Input() disclaimerText =
    'Most payment are instant. Some may take anywhere from XX seconds to XX hours to process.';

  @Output() editRequest = new EventEmitter<'to' | 'from' | 'amount' | 'date' | 'memo' | 'accountType' | 'name' | 'routingNumber' | 'accountNumber'>();

  rows(): TxbKvRow[] {
    const to          = this.toLabel ?? this.toControl?.value ?? '';
    const from        = this.fromLabel ?? this.fromControl?.value ?? '';
    const amount      = this.amountLabel ?? this.formatCurrency(this.amountControl?.value, this.currencyCode);
    const dateValue   = this.dateLabel ?? this.formatDate(this.dateControl?.value);
    const memo        = this.memoControl?.value ?? '';

    const baseRows: TxbKvRow[] = [
      { label: 'To', value: to, editable: true }
    ];

    // Add manual account detail rows if provided (between To and From)
    if (this.accountTypeLabel) {
      baseRows.push({ label: 'Account Type', value: this.accountTypeLabel, editable: true });
    }
    if (this.nameLabel) {
      baseRows.push({ label: 'Name', value: this.nameLabel, editable: true });
    }
    if (this.routingNumberLabel) {
      baseRows.push({ label: 'Routing Number', value: this.routingNumberLabel, editable: true });
    }
    if (this.accountNumberLabel) {
      baseRows.push({ label: 'Account Number', value: this.accountNumberLabel, editable: true });
    }

    baseRows.push(
      { label: 'From',         value: from,      editable: true },
      { label: 'Amount',       value: amount,    editable: true },
      { label: 'Date',         value: dateValue, editable: true },
      { label: 'Memo (optional)', value: memo,   editable: true }
    );

    return baseRows;
  }

  onEdit(row: TxbKvRow) {
    const key = (row.label || '').toLowerCase().replace(/\s+/g, '');
    const fieldMap: Record<string, 'to' | 'from' | 'amount' | 'date' | 'memo' | 'accountType' | 'name' | 'routingNumber' | 'accountNumber'> = {
      'to': 'to',
      'from': 'from',
      'amount': 'amount',
      'date': 'date',
      'memo(optional)': 'memo',
      'accounttype': 'accountType',
      'name': 'name',
      'routingnumber': 'routingNumber',
      'accountnumber': 'accountNumber'
    };
    const field = fieldMap[key];
    if (field) this.editRequest.emit(field);
  }

  // Defaults used when no labels provided
  get defaultTermsLabel(): string {
    return 'I authorize this transfer.';
  }
  get defaultAgreementLabel(): string {
    return 'I accept the transfer terms and agreements.';
  }

  getConsentControl(index: number): FormControl<any> {
    return (this.consentControls && this.consentControls[index]) ? this.consentControls[index] : new FormControl(false);
  }

  private formatCurrency(val: unknown, code = 'USD'): string {
    let n = 0;
    if (typeof val === 'number') n = val;
    else if (typeof val === 'string') {
      const cleaned = val.replace(/,/g, '').replace(/[^0-9.-]/g, '');
      const v = parseFloat(cleaned);
      n = isFinite(v) ? v : 0;
    }
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).format(n || 0);
  }

  private formatDate(val: unknown): string {
    if (!val) return '';
    if (val instanceof Date && !isNaN(val.getTime())) {
      return new Intl.DateTimeFormat('en-US', { month:'long', day:'numeric', year:'numeric' }).format(val);
    }
    if (typeof val === 'string') {
      const m = val.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        const y = Number(m[1]);
        const mo = Number(m[2]);
        const d = Number(m[3]);
        if (Number.isFinite(y) && Number.isFinite(mo) && Number.isFinite(d)) {
          return new Intl.DateTimeFormat('en-US', { month:'long', day:'numeric', year:'numeric' }).format(new Date(y, mo - 1, d));
        }
      }
      const dt = new Date(val);
      if (!isNaN(dt.getTime())) {
        return new Intl.DateTimeFormat('en-US', { month:'long', day:'numeric', year:'numeric' }).format(dt);
      }
      return val;
    }
    return '';
  }

  /** Convert URLs in markdown-style [text](url) to clickable links */
  linkifyText(text: string): string {
    if (!text) return '';
    // Match [text](url) pattern
    return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-accent-600 underline hover:opacity-90">$1</a>');
  }
}


