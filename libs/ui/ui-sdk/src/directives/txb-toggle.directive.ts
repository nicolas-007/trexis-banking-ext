import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({ selector: '[txbToggle]' })
export class TxbToggleDirective {
  /** Target: '#ui-sidebar' | '@next' */
  @Input('txbToggle') target?: string;
  /** Class to toggle on the target (default 'txb-open') */
  @Input() toggleClass = 'txb-open';

  constructor(private host: ElementRef<HTMLElement>, private r2: Renderer2) {}

  private resolveTarget(): HTMLElement | null {
    if (!this.target) return null;
    if (this.target === '@next') return this.host.nativeElement.nextElementSibling as HTMLElement;
    if (this.target.startsWith('#')) return document.getElementById(this.target.slice(1));
    try { return document.querySelector(this.target) as HTMLElement; } catch { return null; }
  }

  @HostListener('click')
  onClick() {
    const el = this.resolveTarget();
    if (!el) return;
    if (el.classList.contains(this.toggleClass)) this.r2.removeClass(el, this.toggleClass);
    else this.r2.addClass(el, this.toggleClass);
  }
}

