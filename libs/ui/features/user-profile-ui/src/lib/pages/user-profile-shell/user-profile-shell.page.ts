import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'trexis-user-profile-shell-page',
  imports: [CommonModule, RouterOutlet],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './user-profile-shell.page.html'
})
export class UserProfileShellPage {}