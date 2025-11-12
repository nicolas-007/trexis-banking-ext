import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ViewEncapsulation, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TxbLeftNavComponent, TxbLeftNavItem } from '@trexis/ui-sdk';
import { EntitlementsStore } from '@trexis/platform-foundation-entitlements-sdk';
import { FeatureFlagsFacade } from '@trexis/platform-foundation-feature-flags-sdk';

// use the individual directives:
// *txbEntitled="'expression'" from @trexis/platform-foundation-entitlements-sdk
// *txbFlag="'flag-name'" from @trexis/platform-foundation-feature-flags-sdk
// Nest them if you need both: <div *txbFlag="'x'"><div *txbEntitled="'y'">...</div></div>

export interface SidebarItem {
  id?: string;             // 'accounts' | 'move-money' | 'contact' | 'more'
  label: string;
  icon?: string;           // PrimeIcon class as fallback
  iconUrl?: string;        // external image url
  iconCssVar?: string;     // e.g. '--ds-icon-accounts' -> url("data:...")
  route?: string;
  exact?: boolean;
  ariaLabel?: string;
  entitlement?: string;    // expression: 'CATEGORY.privilege.TYPE.Value AND|OR ...'
  flag?: string;           // feature flag name
}

@Component({
  selector: 'ui-sidebar',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule, TxbLeftNavComponent],
  template: `
  <div class="border-r border-gray-200 min-h-full">
  <txb-left-nav
      [navItems]="leftNavItems()"
      [showMore]="showMore()"
      (itemClick)="onLeftNavItem($event)"
      (moreClick)="onLeftNavMore()"
    />
  </div>
  `
})
export class SidebarComponent {
  private readonly entitlements = inject(EntitlementsStore);
  private readonly flags = inject(FeatureFlagsFacade);
  
  @Input() items: SidebarItem[] = [
    { 
      id: 'accounts',   
      label: 'ACCOUNTS',   
      iconCssVar: '--ds-icon-accounts',   
      route: '/accounts', 
      exact: true,
      entitlement: 'DASHBOARD.read.ACCOUNT.ManageAccount',
      flag: 'manage-accounts'
    },
    { 
      id: 'move-money', 
      label: 'MOVE MONEY', 
      iconCssVar: '--ds-icon-move-money', 
      route: '/payments/move-money', 
      exact: true,
      entitlement: 'MONEY_MOVEMENT.create.ACCOUNT.InternalTransfer OR MONEY_MOVEMENT.read.ACCOUNT.InternalTransfer',
      flag: 'move-money-internal-transfer'
    },
    { 
      id: 'contact',    
      label: 'CONTACT',    
      iconCssVar: '--ds-icon-contact',    
      route: '/contact',  
      exact: true
    },
    { 
      id: 'more',       
      label: 'MORE',       
      icon: 'pi pi-bars',                 
      route: '/more',     
      exact: true,
      entitlement: 'SELF_SERVICE.read.ENTITY.ManageStatements OR ADMINISTRATION.read.USER.UserManagement',
      flag: 'self-service'
    }
  ];

  @Output() itemSelected = new EventEmitter<{ index: number; item: SidebarItem }>();

  private _activeIndex = signal(0);
  activeIndex = () => this._activeIndex();

  select(i: number, item: SidebarItem) {
    this._activeIndex.set(i);
    this.itemSelected.emit({ index: i, item });
  }

  constructor(private router: Router) {}

  leftNavItems(): TxbLeftNavItem[] {
    return this.items
      .filter(i => (i.id || '').toLowerCase() !== 'more')
      .filter(i => !i.entitlement || this.entitlements.has(i.entitlement))
      .filter(i => !i.flag || this.flags.isEnabledSnapshot(i.flag, true))
      .map((item, idx) => ({
        id: item.id || item.label,
        label: item.label,
        icon: this.resolveIconUrl(item),
        isActive: idx === this.activeIndex(),
        bgClass: idx === this.activeIndex() ? 'bg-surface-50' : 'bg-white',
        textClass: idx === this.activeIndex() ? 'text-text-primary' : 'text-text-secondary'
      }));
  }

  onLeftNavItem(item: TxbLeftNavItem) {
    const idx = this.items.findIndex(i => (i.id || i.label) === item.id);
    if (idx >= 0) {
      this.select(idx, this.items[idx]);
      const route = this.items[idx].route;
      if (route) this.router.navigateByUrl(route);
    }
  }

  showMore(): boolean {
    const more = this.items.find(i => (i.id || '').toLowerCase() === 'more');
    if (!more) return false;
    
    // Check entitlement
    if (more.entitlement && !this.entitlements.has(more.entitlement)) return false;
    
    // Check feature flag
    if (more.flag && !this.flags.isEnabledSnapshot(more.flag, true)) return false;
    
    return true;
  }

  onLeftNavMore() {
    const more = this.items.find(i => (i.id || '').toLowerCase() === 'more');
    if (more?.route) this.router.navigateByUrl(more.route);
  }

  private resolveIconUrl(item: SidebarItem): string {
    if (item.iconUrl) return item.iconUrl;
    if (item.iconCssVar) {
      const v = getComputedStyle(document.documentElement).getPropertyValue(item.iconCssVar).trim();
      const m = v.match(/url\(("|')?(.*?)(\1)\)/);
      if (m) return m[2];
    }
    return '';
  }
}
