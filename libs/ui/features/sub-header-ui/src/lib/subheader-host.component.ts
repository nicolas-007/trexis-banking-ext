import { CommonModule } from '@angular/common';
import { Component, EnvironmentInjector, ViewEncapsulation, ChangeDetectionStrategy, inject, Type } from '@angular/core';
import { ActivatedRouteSnapshot, Router, NavigationEnd } from '@angular/router';
import {
  filter, startWith, map, distinctUntilChanged, switchMap, of, Observable,
  isObservable, from, combineLatest, tap
} from 'rxjs';
import { TxbSubheaderRendererComponent } from './subheader-renderer.component';
import { TXB_SUBHEADER_REGISTRIES, mergeRegistries, SubheaderEntry } from './subheader.tokens';
import { TxbSubheaderSkeletonComponent } from './subheader-skeleton.component';

@Component({
  standalone: true,
  selector: 'txb-subheader-host',
  imports: [CommonModule, TxbSubheaderRendererComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <txb-subheader-renderer
      *ngIf="vm | async as state"
      [component]="state?.component"
      [props]="state?.props">
    </txb-subheader-renderer>
  `
})
export class TxbSubheaderHostComponent {
  private router = inject(Router);
  private env = inject(EnvironmentInjector);
  private registries = inject(TXB_SUBHEADER_REGISTRIES);
  private registry = mergeRegistries(this.registries);

  /** cache remote-loaded components by key */
  private componentCache = new Map<string, Type<any>>();

  /** Emits { component, props } or null */
  vm: Observable<{ component: any; props: any } | null> = this.router.events.pipe(
    filter(e => e instanceof NavigationEnd),
    startWith(null),
    map(() => this.pickSubheaderFromTree(this.router.routerState.snapshot.root)),
    distinctUntilChanged((a, b) => a.key === b.key && JSON.stringify(a.props) === JSON.stringify(b.props)),
    switchMap(({ key, props }) => this.resolveEntry(key, props))
  );

  /** Find nearest (deepest → upwards) snapshot that has a subheader key */
  private pickSubheaderFromTree(root: ActivatedRouteSnapshot): { key?: string; props?: any } {
    let node: ActivatedRouteSnapshot | null = root;
    let deepest: ActivatedRouteSnapshot = root;
    while (deepest.firstChild) deepest = deepest.firstChild;

    // crawl up until we find data.subheader
    node = deepest;
    while (node) {
      const key = node.data?.['subheader'] as string | undefined;
      if (key) {
        return { key, props: node.data?.['subheaderProps'] };
      }
      node = node.parent || null;
    }
    return {}; // none found
  }

  private resolveEntry(key?: string, override?: Record<string, any>) {
    if (!key) return of(null);

    const entry: SubheaderEntry | undefined = this.registry[key];
    if (!entry) {
      console.warn(`[SubheaderHost] No registry entry found for key "${key}". Available:`, Object.keys(this.registry));
      return of(null);
    }

    const skeletonCmp = entry.skeleton ?? TxbSubheaderSkeletonComponent;

    // 1) Component (local or remote)
    const cmp$ = this.loadComponent(entry, key);
    // 2) Props (sync | promise | observable)
    const props$ = this.loadProps(entry);

    // Show skeleton while either loads, then swap to real
    return combineLatest([cmp$, props$]).pipe(
      map(([cmp, props]) => ({
        component: cmp ?? skeletonCmp,
        props: { ...(props ?? {}), ...(override ?? {}) }
      })),
      startWith({ component: skeletonCmp, props: {} })
    );
  }

  private loadComponent(entry: SubheaderEntry, key: string): Observable<Type<any>> {
    if (entry.component) return of(entry.component);
    const cached = this.componentCache.get(key);
    if (cached) return of(cached);
    if (entry.loadComponent) {
      return from(entry.loadComponent()).pipe(
        tap((type) => this.componentCache.set(key, type))
      );
    }
    // Default to skeleton if nothing provided
    return of(TxbSubheaderSkeletonComponent);
  }

  private loadProps(entry: SubheaderEntry): Observable<any> {
    if (!entry.resolve) return of({});
    if (typeof entry.resolve === 'function') {
      const out = entry.resolve(this.env);
      if (isObservable(out)) return out;
      if (out && typeof (out as any).then === 'function') return from(out as Promise<any>);
      return of(out);
    }
    return of(entry.resolve);
  }
}

