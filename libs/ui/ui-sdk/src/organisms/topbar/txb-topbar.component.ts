// import { CommonModule } from '@angular/common';
// import { Component, EventEmitter, Input, Output, ViewEncapsulation, signal } from '@angular/core';
// import { BadgeModule } from 'primeng/badge';
// import { StyleClassModule } from 'primeng/styleclass';
// import { BrandLogoComponent } from '../../atoms/brand-logo/txb-brand-logo.component';

// export type TxbTopbarVariant = 'brand' | 'surface';

// export interface TxbNavItem {
//   label: string;
//   icon: string;     // PrimeIcon class, e.g. 'pi pi-users'
//   badge?: string;
//   to?: string;      // optional router link (host/header can wrap the click)
// }

// @Component({
//   selector: 'txb-topbar',
//   standalone: true,
//   encapsulation: ViewEncapsulation.None,
//   imports: [CommonModule, BadgeModule, StyleClassModule, BrandLogoComponent],
//   template: `
//     <div class="h-14 px-4 lg:px-6 bg-brand-600 text-text-inverse border-b border-gray-200 flex items-center justify-between">
//       <div class="flex items-center gap-2">
//         <txb-brand-logo variant="header" alt="Brand Logo"></txb-brand-logo>
//       </div>

//       <!-- Right: notifications and projected content -->
//       <div class="flex items-center gap-3">
//         <button type="button" class="relative inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/10">
//           <i class="pi pi-bell text-lg"></i>
//           <span class="absolute top-1 right-1 inline-block w-2 h-2 rounded-full bg-red-600"></span>
//         </button>

//         <div class="flex items-center gap-2"><ng-content></ng-content></div>
//       </div>
//     </div>
//   `
// })
// export class TxbTopbarComponent {
//   @Input() navItems: TxbNavItem[] = [
//     { label: 'Dashboard', icon: 'pi-th-large', to: '' },
//     { label: 'Bookmarks', icon: 'pi-bookmark', to: '' },
//     { label: 'Team', icon: 'pi-users', to: '' },
//     { label: 'Messages', icon: 'pi-comments', badge: '8', to: '' },
//     { label: 'Calendar', icon: 'pi-calendar', to: '' }
//   ];

//   @Input() variant: TxbTopbarVariant = 'brand';
//   @Input() brandName: string = 'Trexis'; // Theme-aware brand name
//   @Input() selected = signal<string | null>('Dashboard');

//   @Output() navSelected = new EventEmitter<TxbNavItem>();

//   onSelect(item: TxbNavItem) {
//     this.selected.set(item.label);
//     this.navSelected.emit(item);
//   }
// }


import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, ViewEncapsulation, signal } from '@angular/core';
import { BrandLogoComponent } from '../../atoms/brand-logo/txb-brand-logo.component';

export type TxbTopbarVariant = 'brand' | 'surface';

export interface TxbNavItem {
  label: string;
  icon: string;
  badge?: string;
  to?: string;
}

@Component({
  selector: 'txb-topbar',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule, BrandLogoComponent],
  template: `
    <div class="h-[44px] px-4 lg:px-6 bg-brand-600 text-text-inverse border-b border-gray-200
                flex items-center justify-between w-full">
      <!-- Left / brand -->
      <div class="flex items-center gap-2">
        <ng-content select="[txbBrand]"></ng-content>
        <ng-container *ngIf="showDefaultBrand">
          <txb-brand-logo variant="header" alt="Brand Logo"></txb-brand-logo>
        </ng-container>
      </div>

      <!-- Right / actions -->
      <div class="flex items-center gap-3">
        <ng-container *ngIf="showDefaultActions">
          <!-- Keep empty by default; header can pass its actions -->
        </ng-container>
        <ng-content select="[txbActions]"></ng-content>
      </div>
    </div>
  `
})
export class TxbTopbarComponent {
  @Input() variant: TxbTopbarVariant = 'brand';

  /** Optional nav API you already had */
  @Input() navItems: TxbNavItem[] = [];
  @Input() selected = signal<string | null>(null);
  @Output() navSelected = new EventEmitter<TxbNavItem>();

  /** New: control whether the component renders built-in brand/actions */
  @Input() showDefaultBrand = true;
  @Input() showDefaultActions = true;

  onSelect(item: TxbNavItem) {
    this.selected.set(item.label);
    this.navSelected.emit(item);
  }
}
