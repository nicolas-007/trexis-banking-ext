import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import {
  AccountsTransactionsFacade,
} from '@trexis/business-accounts-transactions-sdk';
import { WorkspaceFacade } from '@trexis/business-workspace-sdk';
import type { Account } from '@trexis/domain-accounts-transactions-models';

@Component({
  selector: 'txb-accounts-transactions-widget',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  // Zifi keeps platform deps hidden via the Business SDK provider factory:
  providers: [],
  template: `
    <div style="padding:20px; border: 2px solid #6366f1; border-radius: 12px; background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
      <div style="display: flex; align-items: center; margin-bottom: 16px;">
        <div style="width: 32px; height: 32px; background: #6366f1; border-radius: 6px; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
          <span style="color: white; font-weight: bold; font-size: 16px;">Z</span>
        </div>
        <h1 style="font-size: 24px; font-weight: 700; color: #1e293b; margin: 0;">Zifi Banking</h1>
      </div>

      <div style="background: white; border-radius: 8px; padding: 16px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);">
        <h2 style="font-size: 18px; font-weight: 600; color: #334155; margin: 0 0 12px 0;">Your Accounts</h2>
        <ul style="list-style: none; padding: 0; margin: 0;">
          <li *ngFor="let a of accounts()"
              style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f1f5f9;">
            <div>
              <div style="font-weight: 600; color: #1e293b; font-size: 16px;">{{ a.title || a.id }}</div>
              <div style="font-size: 14px; color: #64748b;">{{ a.maskedNumber || '****' }}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-weight: 700; font-size: 18px; color: #059669;">
                {{ a.balances?.available | number:'1.2-2' }} USD
              </div>
            </div>
          </li>
        </ul>
      </div>

      <div style="margin-top: 16px; padding: 12px; background: rgba(99, 102, 241, 0.1); border-radius: 6px;">
        <small style="color: #6366f1; font-weight: 500;">
          Powered by Zifi UI → &#64;trexis/business-accounts-transactions-sdk
        </small>
      </div>
    </div>
  `
})
export class ZifiAccountsTransactionsWidgetComponent implements OnInit {
  private facade = inject(AccountsTransactionsFacade);
  private workspace = inject(WorkspaceFacade);
  readonly accounts = signal<Account[]>([]);

  async ngOnInit() {
    // Get workspace ID from workspace context
    const workspaceId = await new Promise<string | null>((resolve) => {
      this.workspace.selectedId().subscribe(id => resolve(id));
    });

    if (!workspaceId) {
      console.warn('No workspace selected, cannot load accounts');
      return;
    }

    // Load accounts using the facade
    const accounts = await new Promise<Account[]>((resolve, reject) => {
      this.facade.listAccounts(workspaceId).subscribe({
        next: accounts => resolve(accounts),
        error: err => reject(err)
      });
    });

    this.accounts.set(accounts);
  }
}

// IMPORTANT: re-export with the SAME name the remote expects:
export { ZifiAccountsTransactionsWidgetComponent as AccountsTransactionsWidgetComponent };
