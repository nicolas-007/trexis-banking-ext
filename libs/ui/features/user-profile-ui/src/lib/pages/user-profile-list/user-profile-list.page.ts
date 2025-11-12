import {
  Component, OnInit, ViewEncapsulation, signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';
import { MOCK_SECTION } from './user-profile-list.mock';

@Component({
  selector: 'trexis-user-profile-list',
  standalone: true,
  encapsulation: ViewEncapsulation.Emulated,
  imports: [
    CommonModule,
    SkeletonModule,
  ],
  template: `
  <div class="px-3 sm:px-4 md:px-6 lg:px-8 py-4">
    <h3 class="mb-2 mt-4 font-normal text-sm">Profile & Contacts</h3>
    <div class="block bg-surface-0 border border-gray-200 rounded-lg shadow-sm text-text-primary">

      <div class="flex border-b-1 border-gray-300 last:border-b-0 px-5 border-solid py-3 text-sm">{{ userProfile()[0].entityName }} <span class="ml-auto">></span></div>
      <div class="flex border-b-1 border-gray-300 last:border-b-0 px-5 border-solid py-3 text-sm">{{ userProfile()[1].entityName }} <span class="ml-auto">></span></div>
    
      </div>
   </div> 
  `
})
export class UserProfileListPage implements OnInit {
  readonly loading = signal(false);
  readonly userProfile = signal<any>([]);

  async ngOnInit() {
    await this.load();
  }

  private async load() {
    this.loading.set(true);
    try {
      this.userProfile.set(MOCK_SECTION as any);
    } finally {
      this.loading.set(false);
    }
  }
}