import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'trexis-transaction-details-page',
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './transaction-details.page.html'
})
export class TransactionDetailsPage {}


