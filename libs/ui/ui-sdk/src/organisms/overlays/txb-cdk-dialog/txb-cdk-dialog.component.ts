import { CommonModule } from '@angular/common';
import { Component, Injector, Provider, TemplateRef, Type, ViewEncapsulation, inject } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';

export interface TxbCdkDialogData {
  /** The body component to render inside the dialog */
  component: Type<unknown>;
  /** Optional header: either a component or an ng-template provided by caller */
  headerComponent?: Type<unknown> | null;
  headerTemplate?: TemplateRef<any> | null;
  /** Optional array of providers for the child component tree (services, tokens, etc.) */
  providers?: Provider[];
  /** Optional bag of props to pass down as a plain object (available via inject(DIALOG_DATA)) */
  props?: Record<string, unknown>;
}

/**
 * A thin dialog shell that composes a header (optional) + body (required).
 * Inner content is rendered via ngComponentOutlet with a child injector that
 * includes DialogRef and DIALOG_DATA so children can close the dialog or read props.
 */
@Component({
  selector: 'txb-cdk-dialog',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  host: { class: 'block h-full' },
  template: `
    <div class="bg-surface-50 shadow-lg flex flex-col h-full max-w-full">
      <!-- Header: prefer component, then template -->
      <ng-container *ngIf="data.headerComponent; else templatedHeader">
        <ng-container *ngComponentOutlet="data.headerComponent as any; injector: childInjector"></ng-container>
      </ng-container>
      <ng-template #templatedHeader>
        <ng-container *ngIf="data.headerTemplate">
          <ng-container *ngTemplateOutlet="data.headerTemplate"></ng-container>
        </ng-container>
      </ng-template>
      <!-- Content (no padding so callers can do full-bleed headers like steppers) -->
      <div class="flex-grow overflow-y-auto min-h-0">
        <ng-container *ngComponentOutlet="data.component as any; injector: childInjector"></ng-container>
      </div>
    </div>
  `
})
export class TxbCdkDialogComponent {
  readonly data = inject<TxbCdkDialogData>(DIALOG_DATA);
  readonly ref = inject(DialogRef<unknown>);
  /** Child injector makes DialogRef and DIALOG_DATA available to inner components */
  childInjector: Injector;

  constructor(private parent: Injector) {
    const providers: Provider[] = [
      ...(this.data?.providers ?? []),
      { provide: DialogRef, useValue: this.ref },
      { provide: DIALOG_DATA, useValue: this.data?.props ?? {} },
    ];
    this.childInjector = Injector.create({ providers, parent: this.parent });
  }
}


