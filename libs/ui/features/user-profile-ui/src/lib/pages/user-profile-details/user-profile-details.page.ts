import { Component, OnInit, ViewEncapsulation, inject, signal } from '@angular/core';
import { CommonModule, DatePipe, DOCUMENT } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';
import { MOCK_SECTIONS } from './user-profile-details.mock';
import { UserProfileFacade, formatAddressLabel, formatAddress, formatPhoneNumber } from '@trexis/user-profile-sdk';
import { WorkspaceFacade } from '@trexis/business-workspace-sdk';
import type { TenantUserProfile, ProfileAddresses, ProfileContactPoints } from '@trexis/user-profile-models';
import { Subscription } from 'rxjs';
import { TxbKeyValueListComponent, TxbKvRow, TxbButtonComponent, TxbHeaderProfileComponent } from '@trexis/ui-sdk';

@Component({
  selector: 'trexis-user-profile-details',
  standalone: true,
  encapsulation: ViewEncapsulation.Emulated,
  imports: [
    CommonModule,
    SkeletonModule,
    TxbKeyValueListComponent,
    TxbButtonComponent,
    TxbHeaderProfileComponent
  ],
  providers: [DatePipe],
  templateUrl: './user-profile-details.page.html'
})
export class UserProfileDetailsPage implements OnInit {
  private readonly facade = inject(UserProfileFacade);
  private readonly workspace = inject(WorkspaceFacade);
  private document = inject(DOCUMENT);
  public _datePipe: DatePipe = inject(DatePipe);

  readonly loading = signal(false);
  readonly userProfile = signal<TenantUserProfile>({});

  get themeUserAvatarIconUrl(): string {
    return this.getThemeAsset('--ds-profile-avatar-url') || '/assets/trexis/icons/profile-avatar.svg';
  }

  get themeBusinessAvatarIconUrl(): string {
    return this.getThemeAsset('--ds-business-profile-avatar-url') || '/assets/trexis/icons/business-profile-avatar.svg';
  }

  get themeShieldIconUrl(): string {
    return this.getThemeAsset('--ds-ui-shield-icon-url') || '/assets/trexis/icons/ui-shield.svg';
  }

  get themeChevronRightIconUrl(): string {
    return this.getThemeAsset('--ds-ui-chevron-right-url') || '/assets/trexis/icons/ui-chevron-right.svg';
  }

  get themeSecurityVerifiedIconUrl(): string {
    return this.getThemeAsset('--ds-ui-verified-icon-url') || '/assets/trexis/icons/ui-security-verified-1.svg';
  }

  get themeEditPencilIconUrl(): string {
    return this.getThemeAsset('--ds-ui-edit-pencil-url') || '/assets/trexis/icons/ui-edit-pencil.svg';
  }

  primaryProfile: { fullName: string, username: string, lastLogin: string } = {
    fullName: '',
    username: '',
    lastLogin: ''
  };

  emailHeader = { title: 'Email Addresses' };
  addressHeader = { title: 'Addresses' };
  phoneHeader = { title: 'Phone Numbers' };

  emailRows: TxbKvRow[] = [];

  securityHeader = { title: 'Security Verification Contacts', leadingIconUrl: this.themeShieldIconUrl };
  securityRows: any = [
    { label: 'Mobile Phone', value: '(555) 654-3210' },
    { label: 'Work Email', value: 'tony.stark@starkindustries.com' },
    { label: 'Security', isLinkRow: true, linkLabel: 'To edit, go to Security Center', routerLink: ['/security'], linkIconUrl: this.themeChevronRightIconUrl }
  ];

  showButtonContent: { showContent: boolean, text: string, icon: string, editContent: boolean }[] = [];
  totalProfiles = 1;

  async ngOnInit() {
    await this.load();

    this.buildPrimaryProfile();
    this.buildShowButtonContent();
    this.calTotalProfiles();
  }

  private async load() {
    this.loading.set(true);
    try {
      const workspaceId = await new Promise<string | null>((resolve) => {
        let sub: Subscription | undefined;
        sub = this.workspace.selectedId().subscribe(id => {
          resolve(id);
          sub?.unsubscribe();
        });
      });

      if (!workspaceId) {
        console.warn('[UserProfileListPage] No workspace selected; using mock.');
        this.userProfile.set(MOCK_SECTIONS as any);
        return;
      }

      let userProfile: TenantUserProfile = {};
      try {
        userProfile = await new Promise<TenantUserProfile>((resolve, reject) => {
          let sub: Subscription | undefined;
          sub = this.facade.getTenantUserProfile(true).subscribe({
            next: a => { resolve(a); sub?.unsubscribe(); },
            error: err => { reject(err); sub?.unsubscribe(); }
          });
        });
      } catch (err) {
        console.error('[UserProfileListPage] Failed to load accounts', err);
        userProfile = {};
      }
      this.userProfile.set(userProfile);
    } finally {
      this.loading.set(false);
    }
  }

  private getThemeAsset(varName: string): string {
    return getComputedStyle(this.document.documentElement).getPropertyValue(varName).trim();
  }

  buildPrimaryProfile() {
    this.primaryProfile =  {
      fullName: `${this.userProfile().firstName} ${this.userProfile().lastName}`,
      username: this.userProfile().username ?? '',
      lastLogin: this.formateLastLoginDate(this.userProfile().lastLogin ?? '')
    }

    this.setUserEmail();
  }

  setUserEmail() {
    this.emailRows.push({
      label: 'Work',
      value: this.userProfile().email ?? '',
      trailingIconUrl: this.userProfile().emailVerified ? this.themeSecurityVerifiedIconUrl : '',
      editable: this.userProfile().emailVerified ? false: this.showButtonContent[0].editContent,
      editIconUrl: this.themeEditPencilIconUrl
    });
  }

  formateLastLoginDate(lastLogin: string): string {
    return this._datePipe.transform(lastLogin, "MMM dd, y 'at' h:mma")?.replace('AM', 'am').replace('PM', 'pm') ?? '';
  }

  buildShowButtonContent() {
    this.showButtonContent = [{ showContent: false, text: 'Show Details', icon: 'pi pi-plus', editContent: false }];

    this.userProfile().entities?.forEach(() => {
      this.showButtonContent.push({
        showContent: false,
        text: 'Show Details', 
        icon: 'pi pi-plus' ,
        editContent: false
      });
    });
  }

  calTotalProfiles() {
    this.totalProfiles = (this.userProfile().entities?.length ?? 0) + 1;
  }

  createPhoneRows(data: ProfileContactPoints[] | undefined, index: number): TxbKvRow[] {
    const phoneRows: TxbKvRow[] = [];
    data?.forEach((v: ProfileContactPoints) => {
      phoneRows.push({
        label: v.name ?? '',
        value: formatPhoneNumber(v.value ?? ''),
        trailingIconUrl: v.primary ? this.themeSecurityVerifiedIconUrl : '',
        editable: this.showButtonContent[index].editContent,
        editIconUrl: this.themeEditPencilIconUrl
      });
    });
    return phoneRows;
  }

  createAddressRows(data: ProfileAddresses[] | undefined, index: number): TxbKvRow[] {
    const addressRows: TxbKvRow[] = [];
    data?.forEach((v: ProfileAddresses, i: number) => {
      addressRows.push({
        label: formatAddressLabel(v.type ?? '', v.primary),
        value: formatAddress(v ?? ''),
        trailingIconUrl: '',
        editable: this.showButtonContent[index].editContent,
        editIconUrl: this.themeEditPencilIconUrl
      });
    });
    return addressRows;
  }

  onToggleProfileDetails(i: number = 0) {
    const check = this.showButtonContent[i].showContent;

    this.showButtonContent[i].showContent = !check;
    this.showButtonContent[i].text = check ? 'Show Details' : 'Hide Details';
    this.showButtonContent[i].icon = check ? 'pi pi-plus' : 'pi pi-minus';
  }

  onEdit(i: number) {
    const check = this.showButtonContent[i].editContent;
    this.showButtonContent[i].editContent = !check;
  }
}