import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TxbBottomBarItemComponent } from '../../molecules/bottom-bar-item/txb-bottom-bar-item.component';

export interface TxbLeftNavItem {
  id: string;
  label: string;
  isActive: boolean;
  bgClass?: string;      // e.g., 'bg-surface-50' | 'bg-white'
  textClass?: string;    // label color (e.g., 'text-text-primary')
}

@Component({
  selector: 'txb-left-nav',
  standalone: true,
  imports: [CommonModule, TxbBottomBarItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      class="w-20 h-[980px] flex flex-col bg-white"
      role="navigation"
      aria-label="Main navigation"
      [attr.data-model-id]="dataModelId"
    >
      <!-- Top stack of buttons -->
      <div class="flex w-20 h-[292px] relative flex-col items-start shadow-[0_4px_20px_rgba(0,0,0,0.10)]">
        <ng-container *ngFor="let item of navItems; trackBy: trackById">
          <txb-bottom-bar-item
            [label]="item.label"
            [useProjectedIcon]="true"
            [selected]="item.isActive"
            [bgClass]="item.bgClass || (item.isActive ? 'bg-surface-50' : 'bg-white')"
            [labelColorClass]="item.textClass || 'text-text-primary'"
            [labelClass]="labelClassFor(item.id)"
            [buttonClass]="'self-stretch w-full flex-[0_0_auto]'"
            [ariaLabel]="item.label"
            (buttonClick)="onItemClick(item)"
          >
            <!-- Masked icon uses currentColor for fill; set color via iconColorClass() -->
            <span icon class="inline-flex items-center justify-center" [ngClass]="iconColorClass(item)">
              <span
                class="inline-block w-[25px] h-[25px]"
                aria-hidden="true"
                [style.backgroundColor]="'currentColor'"
                [style.maskImage]="iconVarUrl(item.id)"
                [style.webkitMaskImage]="iconVarUrl(item.id)"
                [style.maskRepeat]="'no-repeat'"
                [style.webkitMaskRepeat]="'no-repeat'"
                [style.maskPosition]="'center'"
                [style.webkitMaskPosition]="'center'"
                [style.maskSize]="'contain'"
                [style.webkitMaskSize]="'contain'">
              </span>
            </span>
          </txb-bottom-bar-item>
        </ng-container>

        <!-- MORE button (custom icon composed with utility classes) -->
        <txb-bottom-bar-item
          *ngIf="showMore"
          [label]="'MORE'"
          [selected]="false"
          [bgClass]="'bg-white'"
          [labelColorClass]="'text-text-secondary'"
          [labelClass]="'-mx-[0.5px]'"
          [buttonClass]="'self-stretch w-full flex-[0_0_auto]'"
          [ariaLabel]="'MORE'"
          [useProjectedIcon]="true"
          (buttonClick)="onMoreClick()"
        >
          <div icon class="relative w-[25px] h-[25px] text-gray-400" aria-hidden="true">
            <div class="relative w-[64%] h-[52%] top-[24%] left-[18%]">
              <div class="absolute w-full h-[15.38%] top-0 left-0 bg-current rounded-xl"></div>
              <div class="absolute w-full h-[15.38%] top-[42.31%] left-0 bg-current rounded-xl"></div>
              <div class="absolute w-full h-[15.38%] top-[84.61%] left-0 bg-current rounded-xl"></div>
            </div>
          </div>
        </txb-bottom-bar-item>
      </div>

      <div class="h-[688px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.10)]"></div>
    </nav>
  `
})
export class TxbLeftNavComponent {
  /** Optional metadata passthrough from the design tool */
  @Input() dataModelId: string | number = '6912:2836';

  @Input() navItems: TxbLeftNavItem[] = [
    {
      id: 'accounts',
      label: 'ACCOUNTS',
      isActive: true,
      bgClass: 'bg-surface-50',
      textClass: 'text-text-primary',
    },
    {
      id: 'move-money',
      label: 'MOVE MONEY',
      isActive: false,
      bgClass: 'bg-white',
      textClass: 'text-text-primary',
    },
    {
      id: 'contact',
      label: 'CONTACT',
      isActive: false,
      bgClass: 'bg-white',
      textClass: 'text-text-primary',
    },
    {
      id: 'services',
      label: 'SERVICES',
      isActive: false,
      bgClass: 'bg-white',
      textClass: 'text-text-primary',
    }
  ];

  @Input() showMore = true;

  /** Emits when a nav item is clicked */
  @Output() itemClick = new EventEmitter<TxbLeftNavItem>();
  /** Emits when MORE is clicked */
  @Output() moreClick = new EventEmitter<void>();

  trackById = (_: number, item: TxbLeftNavItem) => item.id;

  onItemClick(item: TxbLeftNavItem) {
    this.itemClick.emit(item);
  }
  onMoreClick() {
    this.moreClick.emit();
  }

  labelClassFor(id: string): string {
    switch (id) {
      case 'accounts':
        return '-mx-[12.5px]';
      case 'move-money':
        return '-mx-[20px]';
      case 'contact':
        return '-mx-[9px]';
      case 'services':
        return '-mx-[12px]';
      default:
        return '-mx-[10px]';
    }
  }

  iconVarUrl(id: string): string {
    const map: Record<string, string> = {
      'accounts': '--ds-icon-accounts',
      'move-money': '--ds-icon-move-money',
      'contact': '--ds-icon-contact'
    };
    const varName = map[id] || '';
    return varName ? `var(${varName})` : '';
  }

  iconColorClass(item: TxbLeftNavItem): string {
    // Active icon should use brand accent (purple for Zifi); inactive a muted gray
    return item.isActive ? 'text-accent-500' : 'text-gray-400';
  }
}


