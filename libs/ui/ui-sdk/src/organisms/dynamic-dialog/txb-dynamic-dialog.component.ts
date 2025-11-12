import { CommonModule } from '@angular/common';
import { Component, Injector, Provider, TemplateRef, Type, ViewEncapsulation } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'txb-dynamic-dialog',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="bg-surface-50 shadow-lg flex flex-col h-full max-w-full">
        <!-- Header: prefer component, then template, then default -->
        <ng-container *ngIf="headerComponent; else templatedHeader">
          <ng-container *ngComponentOutlet="headerComponent; injector: childInjector"></ng-container>
        </ng-container>

        <ng-template #templatedHeader>
          <ng-container *ngIf="headerTemplate; else defaultHeader">
            <ng-container *ngTemplateOutlet="headerTemplate"></ng-container>
          </ng-container>
          <ng-template #defaultHeader>
            <!-- <div class="flex items-center justify-between px-4 py-3">
              <div class="text-center flex-1">{{ config.header }}</div>
              <button class="ml-auto" (click)="close()">&times;</button>
            </div> -->
          </ng-template>
        </ng-template>

        <!-- Content area (no padding so consumers can own full-bleed headers like stepper) -->
        <div class="flex-grow overflow-y-auto min-h-0">
            <ng-container *ngComponentOutlet="component; injector: childInjector"></ng-container>
        </div>
    </div>
  `,
})
export class TxbDynamicDialogComponent {
  component: Type<never> | null;
  // Consumers may pass a TemplateRef via config.data.headerTemplate
  headerTemplate?: TemplateRef<any> | null;
  // Or a header component
  headerComponent?: Type<never> | null;
  // Shared injector for header + body
  childInjector: Injector;

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private injector: Injector
  ) {
    this.component = this.config.data?.component ?? null;
    this.headerTemplate = this.config.data?.headerTemplate ?? null;
    this.headerComponent = this.config.data?.headerComponent ?? null;

    const providers: Provider[] = [
      ...(this.config.data?.providers ?? []),
      // Propagate dialog config and ref to child components rendered via ngComponentOutlet
      { provide: DynamicDialogConfig, useValue: this.config },
      { provide: DynamicDialogRef, useValue: this.ref },
    ];
    this.childInjector = Injector.create({ providers, parent: this.injector });
  }

  close() {
    this.ref.close();
  }
}
