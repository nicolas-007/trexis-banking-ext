import { CommonModule } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy,
  signal
} from '@angular/core';
import {
  ActivatedRoute,
  IsActiveMatchOptions,
  NavigationEnd,
  NavigationExtras,
  Router
} from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { TabsModule } from 'primeng/tabs';

export interface TxbTabItem {
  id: string;
  label: string;
  link?: string | any[];
  linkExtras?: NavigationExtras;
  activeOptions?: IsActiveMatchOptions;
  ariaControls?: string;
}

@Component({
  selector: 'txb-tabbar-tabs',
  standalone: true,
  imports: [CommonModule, TabsModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-tabs
      class="w-full border-b border-gray-200"
      [value]="activeIndex()"
      (valueChange)="onPrimeValueChange($event)"
    >
      <p-tablist class="flex w-full">
        <p-tab *ngFor="let tab of tabs; index as i" [value]="i" class="flex-1">
          <span class="text-sm w-full flex items-center justify-center" [class.font-semibold]="isIndexActive(i)">{{ tab.label }}</span>
        </p-tab>
      </p-tablist>
      <!-- <p-tabpanels>
        <p-tabpanel *ngFor="let _ of tabs; index as i" [value]="i">
          Panels are handled by router outside; kept empty intentionally
        </p-tabpanel>
      </p-tabpanels> -->
    </p-tabs>
  `
})
export class TxbTabbarTabsComponent implements OnInit, OnDestroy {
  @Input() tabs: TxbTabItem[] = [];
  @Input() activeId: string | null | undefined;
  @Output() activeIdChange = new EventEmitter<string>();
  @Output() tabSelected = new EventEmitter<TxbTabItem>();

  private sub?: Subscription;
  private internalActiveId = signal<string | null>(null);
  private internalIndex = signal<number>(0);

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.deriveActiveFromRouter();
    this.sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => this.deriveActiveFromRouter());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  isActive(id: string): boolean {
    const controlled = this.activeId ?? null;
    if (controlled !== null) return controlled === id;
    return this.internalActiveId() === id;
  }

  isIndexActive(idx: number): boolean {
    return this.activeIndex() === idx;
  }

  onTabClick(tab: TxbTabItem) {
    this.tabSelected.emit(tab);

    if (this.activeId !== undefined && this.activeId !== null) {
      this.activeIdChange.emit(tab.id);
    } else {
      this.internalActiveId.set(tab.id);
    }

    if (tab.link != null) {
      this.router.navigate(
        Array.isArray(tab.link) ? tab.link : [tab.link],
        { relativeTo: this.route, ...(tab.linkExtras ?? {}) }
      );
    }
  }

  onPrimeValueChange(idx: string | number) {
    const n = typeof idx === 'string' ? parseInt(idx, 10) : idx;
    const tab = this.tabs[n];
    if (!tab) return;
    this.onTabClick(tab);
    this.internalIndex.set(Number(n) || 0);
  }

  private deriveActiveFromRouter() {
    if (this.activeId !== undefined && this.activeId !== null) return;
    if (!this.tabs.some(t => t.link != null)) return;

    for (const t of this.tabs) {
      if (!t.link) continue;
      const tree = this.router.createUrlTree(
        Array.isArray(t.link) ? t.link : [t.link],
        { relativeTo: this.route, ...(t.linkExtras ?? {}) }
      );
      const opts: IsActiveMatchOptions = t.activeOptions ?? {
        paths: 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored'
      };
      if (this.router.isActive(tree, opts)) {
        this.internalActiveId.set(t.id);
        this.internalIndex.set(this.tabs.findIndex(x => x.id === t.id) || 0);
        return;
      }
    }
    if (!this.internalActiveId()) {
      const firstId = this.tabs[0]?.id ?? null;
      if (firstId) this.internalActiveId.set(firstId);
      this.internalIndex.set(0);
    }
  }

  activeIndex(): number {
    if (this.activeId !== undefined && this.activeId !== null) {
      const idx = this.tabs.findIndex(t => t.id === this.activeId);
      return idx >= 0 ? idx : 0;
    }
    return this.internalIndex();
  }

}



