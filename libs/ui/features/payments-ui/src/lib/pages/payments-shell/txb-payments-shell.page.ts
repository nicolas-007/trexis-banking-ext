import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import {TxbTabbarTabsComponent} from "@trexis/ui-sdk";

@Component({
    standalone: true,
    selector: 'txb-payments-shell-page',
    imports: [CommonModule, RouterOutlet, TxbTabbarTabsComponent],
    encapsulation: ViewEncapsulation.None,
    template: `
    <txb-tabbar-tabs [tabs]="tabs"></txb-tabbar-tabs>
    <router-outlet></router-outlet>`
})
export class TxbPaymentsShellPageComponent {
    tabs = [
        {id: '1', label: 'Move Money', link: 'move-money'},
        {id: '2', label: 'External Accounts', link: 'external-accounts'},
        {id: '3', label: 'Scheduled', link: 'scheduled'}
    ]
}


