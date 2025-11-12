// import { CommonModule } from '@angular/common';
// import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, ViewEncapsulation, inject, signal } from '@angular/core';
// import { BrandLogoComponent, TxbTopbarComponent, TxbIconButtonComponent, TxbCompanyPillComponent, TxbMenuListComponent, TxbMenuItem } from '@trexis/ui-sdk';
// import { TxbWorkspacesUiComponent } from '@trexis/ui-features-workspaces-ui';
// import type { IdentityClient } from '@trexis/platform-identity-shared-sdk';
// import { IdentityFacade } from '@trexis/platform-identity-shared-sdk';

// @Component({
//   selector: 'txb-header-ui',
//   standalone: true,
//   encapsulation: ViewEncapsulation.None,
//   imports: [CommonModule, TxbTopbarComponent, BrandLogoComponent, TxbIconButtonComponent, TxbCompanyPillComponent, TxbMenuListComponent, TxbWorkspacesUiComponent],

// })
// export class TxbHeaderUiComponent implements OnInit, OnDestroy {
//   private facade = inject(IdentityFacade, { optional: true });
//   authed = signal(false);

//   isNotificationVisible = signal(true);
//   bannerText =
//     'This is a sample 120 character body message bacon ipsum dolor amet pork belly t-bone tri-tip, chuck drumstick kevin land';


//   companyName = signal('Dynamic Inc');
//   companyOpen = signal(false);
//   currentSubline = '2 Accounts - $123,456.11';
//   hasWorkspace = signal(false);

//   @ViewChild('companyWrap', { static: false }) companyWrap?: ElementRef<HTMLElement>;

//   menuItems: TxbMenuItem[] = [
//     { label: 'My Profile', chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' },
//     { label: 'Company Profile', chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' },
//     { label: 'Security', chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' },
//     { label: 'Log Out', chevron: true, trailingIconUrl: '/assets/trexis/icons/ui-chevron-right.svg' }
//   ];

//   private get identity(): IdentityClient | undefined {
//     return (this.facade as unknown as IdentityClient) ?? (window as any).__trexis_identity_client__;
//   }

//   async ngOnInit() {
//     const id = this.identity;
//     if (id) {
//       await id.initDone;
//       this.authed.set(await id.isAuthenticated());
//     }

//     window.addEventListener('trexis:workspace-selected', (e: any) => {
//       const detail = e?.detail;
//       if (!detail) return;
//       this.companyName.set(detail.title);
//       this.currentSubline = detail.subline || this.currentSubline;
//       this.hasWorkspace.set(true);
//     });

//     try {
//       const ws = sessionStorage.getItem('workspaceID');
//       if (ws) this.hasWorkspace.set(true);
//     } catch {}
//   }
//   ngOnDestroy() {}

//   getThemeIcon(iconKey: string): string {
//     const varName = `--ds-icon-${iconKey}`;
//     const iconClass = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
//     return iconClass || 'pi pi-question';
//   }

//   onCompanyClick() {}

//   onHeaderMenuClick(item: TxbMenuItem) {
//     if (item.label === 'Log Out') {
//       this.identity?.logout();
//     }
//   }

//   onWorkspaceSelected(opt: { id: string; title: string; accountCount: number; totalAmount: string }) {
//     this.companyName.set(opt.title);
//     this.currentSubline = `${opt.accountCount} Accounts - ${opt.totalAmount}`;
//     this.hasWorkspace.set(true);
//   }
// }



