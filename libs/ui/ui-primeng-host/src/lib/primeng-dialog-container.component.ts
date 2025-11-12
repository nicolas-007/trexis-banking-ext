import { CommonModule } from '@angular/common';
import { Component, Injector, Provider, TemplateRef, Type, ViewChild, ViewContainerRef, ChangeDetectorRef, AfterViewInit, OnInit, ViewEncapsulation } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { UI_DIALOG_CONFIG, UI_DIALOG_REF, UiDialogRef } from '@trexis/ui-dialog-sdk';

@Component({
  selector: 'txb-primeng-dialog-container',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule],
  template: `
    <div class="bg-surface-50 shadow-lg flex flex-col h-full max-w-full">
      <ng-container *ngIf="headerComponent; else templatedHeader">
        <ng-container *ngComponentOutlet="headerComponent; injector: childInjector"></ng-container>
      </ng-container>
      <ng-template #templatedHeader>
        <ng-container *ngIf="headerTemplate"></ng-container>
      </ng-template>
      <div class="flex-grow overflow-y-auto min-h-0">
        <ng-container *ngComponentOutlet="component; injector: childInjector"></ng-container>
      </div>
    </div>
  `
})
export class PrimengDialogContainerComponent implements OnInit, AfterViewInit {
  component!: Type<unknown> | null;
  headerTemplate?: TemplateRef<any> | null;
  headerComponent?: Type<unknown> | null;
  childInjector!: Injector;

  constructor(
    private injector: Injector,
    private pRef: DynamicDialogRef,
    private pCfg: DynamicDialogConfig,
    private cdr: ChangeDetectorRef
  ) {
    const opts: any = this.pCfg?.data?.opts ?? {};
    try { console.debug('[DD-Container] ctor opts:', opts); } catch {}
    this.component       = opts.content ?? null;
    this.headerTemplate  = opts.headerTemplate ?? null;
    this.headerComponent = opts.headerComponent ?? null;

    const uiRef: UiDialogRef = {
      close: (r?: any) => this.pRef.close(r),
      onClose: this.pRef.onClose as any
    };

    const providers: Provider[] = [
      ...(opts.providers ?? []),
      { provide: UI_DIALOG_REF,    useValue: uiRef },
      { provide: UI_DIALOG_CONFIG, useValue: opts }
    ];
    this.childInjector = Injector.create({ providers, parent: this.injector });
    try { console.debug('[DD-Container] component:', this.component, 'headerComponent:', this.headerComponent); } catch {}
  }

  ngOnInit(): void {
    try { console.debug('[DD-Container] ngOnInit'); } catch {}
  }

  ngAfterViewInit(): void {
    try { console.debug('[DD-Container] ngAfterViewInit, forcing detectChanges'); } catch {}
    this.cdr.detectChanges();
  }
}


