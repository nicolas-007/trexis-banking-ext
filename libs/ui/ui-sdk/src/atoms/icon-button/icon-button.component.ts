import { Component, ElementRef, EventEmitter, HostListener, Input, Output, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { StyleClassModule } from 'primeng/styleclass';

@Component({
  selector: 'txb-icon-button',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule, ButtonModule, StyleClassModule],
  template: `
    <div class="relative inline-block" #root>
      <!-- Trigger without menu (plain icon button) -->
      <ng-container *ngIf="!menu; else withMenu">
        <p-button
          [icon]="icon"
          [rounded]="true"
          [text]="true"
          [severity]="severity"
          [size]="size"
          [ariaLabel]="ariaLabel"
          [styleClass]="styleClass"
          (onClick)="pressed.emit($event)"
        />
      </ng-container>

      <!-- Trigger with contextual menu (PrimeNG pStyleClass toggles the next sibling) -->
      <ng-template #withMenu>
        <a
          pStyleClass="@next"
          [hideOnOutsideClick]="true"
          enterFromClass="hidden"
          enterActiveClass="animate-scalein"
          leaveToClass="hidden"
          leaveActiveClass="animate-fadeout"
          class="inline-flex items-center justify-center"
          [ngClass]="triggerClass"
          [attr.aria-label]="ariaLabel || 'menu'"
          role="button"
          (click)="toggleMenu($event)"
        >
          <i class="pi" [ngClass]="icon"></i>
        </a>
        <div class=" lg:absolute top-10 right-0 origin-top w-[186px] animate-fadeout"
            [ngClass]="panelClass">
          <div [class.hidden]="menuHidden">
            <ng-content select="[txbMenu]"></ng-content>
          </div>
        </div>
      </ng-template>

      <!-- Optional dot indicator -->
      <span *ngIf="dot"
            class="absolute top-3 left-[61.90%] inline-block w-2 h-2 rounded-full"
            [ngClass]="dotColorClass">
      </span>
    </div>
  `
})
export class TxbIconButtonComponent {
  /** PrimeIcons class, e.g., 'pi pi-bell' */
  @Input() icon?: string;

  /** PrimeNG button severity */
  @Input() severity: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'help' | 'danger' | 'contrast' | undefined = undefined;

  /** PrimeNG button size */
  @Input() size: 'small' | 'large' | undefined = undefined;

  /** Accessible label for the button */
  @Input() ariaLabel?: string;

  /** Adds a small notification dot */
  @Input() dot = false;

  /** Tailwind class for the dot color; theme‑aware default */
  @Input() dotColorClass = 'bg-error-600';

  /** Extra classes for the button */
  @Input() styleClass = '';

  /** Enable contextual menu behaviour using PrimeNG pStyleClass */
  @Input() menu = false;
  /** Extra classes for the clickable trigger when menu=true */
  @Input() triggerClass = '';
  /** Extra classes for the floating panel <ul> when menu=true */
  @Input() panelClass = 'w-60';

  /** Click output */
  @Output() pressed = new EventEmitter<MouseEvent>();

  @ViewChild('root', { static: false }) rootEl?: ElementRef<HTMLElement>;
  menuHidden = true;

  toggleMenu(event: MouseEvent) {
    event.preventDefault();
    this.menuHidden = !this.menuHidden;
  }

  @HostListener('document:click', ['$event'])
  onDocClick(ev: MouseEvent) {
    const target = ev.target as Node;
    if (!this.rootEl?.nativeElement.contains(target)) {
      this.menuHidden = true;
    }
  }
}
