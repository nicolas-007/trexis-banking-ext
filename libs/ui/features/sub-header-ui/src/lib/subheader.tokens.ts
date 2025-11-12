import { EnvironmentInjector, EnvironmentProviders, InjectionToken, Type, makeEnvironmentProviders } from '@angular/core';
import { Observable } from 'rxjs';

export type SubheaderProps = Record<string, any>;

export interface SubheaderEntry {
  /** Local component type (host-owned) */
  component?: Type<any>;
  /** Lazy loader (for remote MFE component) */
  loadComponent?: () => Promise<Type<any>>;
  /** If resolver is async (Observable/Promise), show this while it resolves */
  skeleton?: Type<any>;
  /** Props or a resolver (can return POJO or Observable) */
  resolve?: SubheaderProps | ((inj: EnvironmentInjector) => SubheaderProps | Promise<SubheaderProps> | Observable<SubheaderProps>);
}

export type SubheaderRegistry = Record<string, SubheaderEntry>;

/** Multi token to allow composability if you ever add more registries */
export const TXB_SUBHEADER_REGISTRIES = new InjectionToken<SubheaderRegistry[]>(
  'TXB_SUBHEADER_REGISTRIES',
  { factory: () => [] }
);

/** Helper to merge multiple registries */
export function mergeRegistries(regs: SubheaderRegistry[]): SubheaderRegistry {
  return Object.assign({}, ...regs);
}

/** Host calls this once (in appConfig) to register keys */
export function provideSubheaderRegistry(registry: SubheaderRegistry): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: TXB_SUBHEADER_REGISTRIES, useValue: registry, multi: true }
  ]);
}
