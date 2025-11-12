import { Component, ViewEncapsulation, inject, signal, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TxbContextSwitcherComponent, WorkspaceOption } from '@trexis/ui-sdk';
import { Router } from '@angular/router';


// Workspace SDK
import type { Workspace } from '@trexis/domain-workspace-sdk';

// Domain
import { WorkspaceFacade } from '@trexis/business-workspace-sdk';

function toOption(w: Workspace): WorkspaceOption {
  const count = (w.metadata as any)?.accountCount ?? 0;
  const total = (w.metadata as any)?.totalAmount ?? 0;
  const currency = (w.metadata as any)?.currency ?? 'USD';
  return {
    id: w.id,
    title: w.name ?? w.id,
    accountCount: count,
    totalAmount: new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(total),
  };
}

@Component({
  selector: 'txb-workspaces-ui',
  standalone: true,
  encapsulation: ViewEncapsulation.Emulated,
  imports: [CommonModule, TxbContextSwitcherComponent],
  templateUrl: './workspaces-ui.component.html'
})
export class TxbWorkspacesUiComponent {
  private readonly facade = inject(WorkspaceFacade);
  private readonly router = inject(Router);

  options = signal<WorkspaceOption[]>([]);
  selectedId = signal<string | null>(null);
  currentTitle = signal<string>('All Accounts');
  currentSubline = signal<string>('');
  loading = signal<boolean>(true);

  /** Bubbles the user's selection to host (e.g., header) so it can update labels */
  @Output() selectedChange = new EventEmitter<WorkspaceOption>();

  ngOnInit(): void {
    this.facade.init().subscribe({ complete: () => this.loading.set(false) });

    this.facade.workspaces().subscribe(list => {
      this.options.set(list.map(toOption));
      const sel = this.selectedId();
      if (sel) {
        const w = list.find(x => x.id === sel);
        if (w) {
          this.currentTitle.set(w.name ?? w.id);
          const count = (w.metadata as any)?.accountCount ?? 0;
          const total = (w.metadata as any)?.totalAmount ?? 0;
          const currency = (w.metadata as any)?.currency ?? 'USD';
          const totalFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(total);
          this.currentSubline.set(`${count} Accounts - ${totalFmt}`);
        }
      }
    });

    this.facade.selectedId().subscribe(id => this.selectedId.set(id));

    // Derive header title/subline reactively from selected workspace
    this.facade.selectedWorkspace().subscribe(w => {
      if (!w) {
        this.currentTitle.set('All Accounts');
        this.currentSubline.set('');
        return;
      }
      this.currentTitle.set(w.name ?? w.id);
      const count = (w.metadata as any)?.accountCount ?? 0;
      const total = (w.metadata as any)?.totalAmount ?? 0;
      const currency = (w.metadata as any)?.currency ?? 'USD';
      const totalFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(total);
      this.currentSubline.set(`${count} Accounts - ${totalFmt}`);
    });
  }

  onSelect(workspaceId: string) {
    // Persist via SDK only (storage handled inside the Workspace SDK)
    this.facade.select(workspaceId);
    // Notify host with the selected option so it can update display label
    const opt = this.options().find(o => o.id === workspaceId);
    if (opt) this.selectedChange.emit(opt);

    // If already on /accounts, trigger a lightweight reload of the remote by
    // forcing a brief hop to a different route, then back to /accounts so the
    // remote is torn down and re-initialized with the new workspace.
    const url = this.router.url || '';
    if (url.startsWith('/accounts')) {
      this.router.navigateByUrl('/workspaces', { skipLocationChange: true }).then(() => {
        this.router.navigateByUrl('/accounts');
      });
    } else {
      this.router.navigateByUrl('/accounts');
    }
  }

  onConfigure() {
    this.router.navigateByUrl('/settings');
  }
}
