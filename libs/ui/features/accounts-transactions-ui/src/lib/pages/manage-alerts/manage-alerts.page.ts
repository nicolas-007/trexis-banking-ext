import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'trexis-manage-alerts-page',
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './manage-alerts.page.html'
})
export class ManageAlertsPage {}


