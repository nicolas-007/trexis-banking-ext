import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation, Input } from '@angular/core';
import { Skeleton } from 'primeng/skeleton';

@Component({
  selector: 'txb-skeleton',
  standalone: true,
  imports: [CommonModule, Skeleton],
  encapsulation: ViewEncapsulation.None,
  template: ` <p-skeleton [shape]="shape" [size]="size" [height]="height" [width]="width" [styleClass]="styleClass" /> `,
})
export class TxbSkeletonComponent {
  @Input() styleClass = '';
  @Input() height = ''
  @Input() width = ''
  @Input() shape = ''
  @Input() size = ''
}
