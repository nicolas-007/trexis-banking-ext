import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewEncapsulation,
} from '@angular/core';

@Component({
  selector: 'txb-modal',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  template: `
    <div
      class="fixed inset-0 z-40 bg-black bg-opacity-50 backdrop-blur-sm"
      [class.transition-opacity]="isInitialized"
      [class.duration-300]="isInitialized"
      [class.ease-in-out]="isInitialized"
      [class.opacity-0]="!isOpen"
      [class.pointer-events-none]="!isOpen"
    ></div>
    <div
      class="fixed inset-0 z-50 flex items-center justify-center"
      (click)="close()"
      [class.transition-opacity]="isInitialized"
      [class.duration-300]="isInitialized"
      [class.ease-in-out]="isInitialized"
      [class.opacity-0]="!isOpen"
      [class.pointer-events-none]="!isOpen"
    >
      <div
        class="bg-surface-50 p-6 rounded-lg shadow-lg w-full md:w-3/4 xl:w-1/2 flex flex-col h-[90vh]"
        (click)="$event.stopPropagation()"
      >
        <div class="grid justify-items-center gap-2">
            <div class="justify-self-end"><button (click)="close()">&times;</button></div>
            <div class="text-center">{{ title }}</div>
        </div>
        <div class="py-4 overflow-y-auto flex-1">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
})
export class TxbModalComponent implements OnInit {
  @Input() isOpen = false;
  @Input() title = 'Modal Title';
  @Output() modalClose = new EventEmitter<void>();

  isInitialized = false;

  ngOnInit() {
    setTimeout(() => {
      this.isInitialized = true;
    });
  }

  close() {
    this.isOpen = false;
    this.modalClose.emit();
  }
}
