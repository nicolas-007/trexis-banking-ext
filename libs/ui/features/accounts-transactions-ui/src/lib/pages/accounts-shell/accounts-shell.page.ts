import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'trexis-accounts-shell-page',
  imports: [CommonModule, RouterOutlet],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './accounts-shell.page.html'
})
export class AccountsShellPage {}


