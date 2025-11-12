import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';
import { Component, ViewEncapsulation, ChangeDetectionStrategy, EventEmitter, Input, Output } from '@angular/core';
import { TxbWorkspaceOptionCardComponent } from '../../molecules/workspace-option-card/txb-workspace-option-card.component';

export interface WorkspaceOption {
  id: string;
  title: string;
  accountCount: number;
  totalAmount: string;
}

@Component({
  selector: 'txb-context-switcher',
  standalone: true,
  imports: [CommonModule, SkeletonModule, TxbWorkspaceOptionCardComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="inline-flex flex-col items-start relative shadow-[0_8px_20px_rgba(0,0,0,0.15)] w-[248px]" role="menu" aria-label="Account context menu">
      <!-- Header (currently viewing) -->
      <header *ngIf="selectedId" class="flex flex-col items-center justify-center gap-3 px-2 py-2.5 self-stretch w-full bg-surface-0 rounded-t-sm">
        <div class="text-xs text-text-secondary">Currently viewing as:</div>
        <div class="flex flex-col items-center">
          <h1 class="text-base font-semibold text-text-primary">{{ headerTitle }}</h1>
          <p class="text-xs text-text-secondary">{{ headerSubline }}</p>
        </div>
      </header>

      <div *ngIf="selectedId" class="h-px bg-surface-200 w-full" role="separator" aria-hidden="true"></div>

      <section class="flex items-start gap-4 p-4 self-stretch w-full bg-surface-50 rounded-b-sm flex-col">
        <div class="flex items-start gap-3 self-stretch w-full flex-col">
          <h2 class="text-xs font-normal text-text-primary whitespace-nowrap">{{ selectedId ? 'Switch workspace:' : 'Please select a workspace:' }}</h2>

          <div class="flex flex-col items-start gap-2.5 relative self-stretch w-full" role="group" aria-label="Account options">
            <!-- Loading skeleton state -->
            <ng-container *ngIf="loading; else optionsList">
              <div class="space-y-3">
                <div class="relative rounded border border-surface-200 bg-surface-0 p-5">
                  <div class="absolute inset-y-0 left-0 w-[4px] rounded-l-lg rounded"></div>
                  <div class="flex flex-col gap-2">
                    <p-skeleton width="10rem" height="1.25rem" />
                    <p-skeleton width="8rem" height="1rem" />
                  </div>
                </div>
                <div class="relative rounded border border-surface-200 bg-surface-0 p-5">
                  <div class="absolute inset-y-0 left-0 w-[4px] rounded-l-lg rounded"></div>
                  <div class="flex flex-col gap-2">
                    <p-skeleton width="10rem" height="1.25rem" />
                    <p-skeleton width="8rem" height="1rem" />
                  </div>
                </div>
                <div class="relative rounded border border-surface-200 bg-surface-0 p-5">
                  <div class="absolute inset-y-0 left-0 w-[4px] rounded-l-lg rounded"></div>
                  <div class="flex flex-col gap-2">
                    <p-skeleton width="10rem" height="1.25rem" />
                    <p-skeleton width="8rem" height="1rem" />
                  </div>
                </div>
              </div>
            </ng-container>
            <ng-template #optionsList>
              <txb-workspace-option-card
                *ngFor="let opt of options; trackBy: trackById"
                class="self-stretch w-full"
                [id]="opt.id"
                [title]="opt.title"
                [accountCount]="opt.accountCount"
                [totalAmount]="opt.totalAmount"
                [active]="opt.id === selectedId"
                (select)="onSelectId($event)">
              </txb-workspace-option-card>
            </ng-template>
          </div>
        </div>

        <!-- Configure Button -->
        <button
          type="button"
          class="self-stretch font-bold text-accent-600 text-xs text-center cursor-pointer hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-accent-600 focus:ring-offset-2 transition tracking-wide"
          (click)="configure.emit()"
          role="menuitem"
          [attr.aria-label]="selectedId ? 'Configure account settings' : 'Log out'">
          {{ selectedId ? 'Configure' : 'Log out' }}
        </button>
      </section>
    </nav>
  `
})
export class TxbContextSwitcherComponent {
  @Input() options: WorkspaceOption[] = [
    { id: 'personal', title: 'Personal',  accountCount: 2, totalAmount: '$98,765.22' },
    { id: 'business', title: 'Business',  accountCount: 2, totalAmount: '$123,456.11' }
  ];

  @Input() selectedId: string | null = null;
  @Input() headerTitle = 'All Accounts';
  @Input() headerSubline = '3 Accounts - $222,221.33';
  @Input() loading = false;

  @Output() selectedChange = new EventEmitter<string>();
  @Output() configure = new EventEmitter<void>();

  onSelectId(id: string) {
    this.selectedId = id;
    this.selectedChange.emit(id);
  }

  trackById = (_: number, o: WorkspaceOption) => o.id;
}


