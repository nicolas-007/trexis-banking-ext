import { CommonModule } from '@angular/common';
import {
  Component, Input, ViewChild, ViewContainerRef,
  EnvironmentInjector, ComponentRef, OnChanges, OnDestroy, SimpleChanges, inject, ChangeDetectionStrategy
} from '@angular/core';

@Component({
  standalone: true,
  selector: 'txb-subheader-renderer',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-template #vc></ng-template>`
})
export class TxbSubheaderRendererComponent implements OnChanges, OnDestroy {
  @Input() component!: any;
  @Input() props: Record<string, any> = {};

  @ViewChild('vc', { read: ViewContainerRef, static: true }) vc!: ViewContainerRef;

  private env = inject(EnvironmentInjector);
  private ref?: ComponentRef<any>;

  ngOnChanges(_c: SimpleChanges): void {
    this.render();
  }

  private render() {
    this.vc.clear();
    this.ref?.destroy();
    if (!this.component) return;

    this.ref = this.vc.createComponent(this.component, { environmentInjector: this.env });
    Object.assign(this.ref.instance, this.props);
    this.ref.changeDetectorRef.detectChanges();
  }

  ngOnDestroy() {
    this.ref?.destroy();
  }
}

