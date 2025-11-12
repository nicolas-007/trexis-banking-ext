# Creating Libraries (Platform SDKs, Business SDKs, UI Components)

This guide covers creating the three types of libraries in the treXis Web App SDK architecture.

## Library Types Overview

1. **Platform SDKs**: Low-level services (identity, data models, state management, API clients)
2. **Business SDKs**: Domain-specific APIs that consume Platform SDKs
3. **UI Libraries**: Angular components that consume Business SDKs

## Creating a Platform SDK

Platform SDKs provide foundational services like authentication, data models, state management, etc.

### 1. Generate Library

```bash
npx nx g @nx/angular:library libs/platform/new-platform-sdk \
  --publishable --importPath=@treXis/platform-new-sdk \
  --standalone=true --unitTestRunner=jest --linter=eslint
```

### 2. Create Service Interface

Create `libs/platform/new-platform-sdk/src/lib/new-platform.service.ts`:

```typescript
import { Injectable, InjectionToken, Provider } from '@angular/core';

// Define the service interface
export interface NewPlatformService {
  initialize(config?: any): Promise<void>;
  getData(): Promise<any>;
  isReady(): boolean;
}

// Create injection token
export const NEW_PLATFORM_SERVICE = new InjectionToken<NewPlatformService>('NEW_PLATFORM_SERVICE');

// Default implementation
@Injectable({ providedIn: 'root' })
export class DefaultNewPlatformService implements NewPlatformService {
  private ready = false;

  async initialize(config?: any): Promise<void> {
    console.log('Initializing New Platform SDK with config:', config);
    // Add initialization logic
    this.ready = true;
  }

  async getData(): Promise<any> {
    if (!this.ready) {
      throw new Error('Service not initialized');
    }
    // Add your data fetching logic
    return { message: 'Platform SDK data' };
  }

  isReady(): boolean {
    return this.ready;
  }
}

// Provider factory
export function provideNewPlatformSdk(config?: any): Provider[] {
  return [
    { provide: NEW_PLATFORM_SERVICE, useExisting: DefaultNewPlatformService },
    {
      provide: 'NEW_PLATFORM_CONFIG',
      useFactory: () => {
        // Initialize service with config if needed
        return config || {};
      }
    }
  ];
}
```

### 3. Update Public API

Update `libs/platform/new-platform-sdk/src/public-api.ts`:

```typescript
export * from './lib/new-platform.service';
```

### 4. Add Tests

Update `libs/platform/new-platform-sdk/src/lib/new-platform.service.spec.ts`:

```typescript
import { TestBed } from '@angular/core/testing';
import { DefaultNewPlatformService, NEW_PLATFORM_SERVICE } from './new-platform.service';

describe('NewPlatformService', () => {
  let service: DefaultNewPlatformService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DefaultNewPlatformService]
    });
    service = TestBed.inject(DefaultNewPlatformService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize successfully', async () => {
    await service.initialize();
    expect(service.isReady()).toBe(true);
  });

  it('should fetch data when ready', async () => {
    await service.initialize();
    const data = await service.getData();
    expect(data).toBeDefined();
  });
});
```

## Creating a Business SDK

Business SDKs implement domain logic and consume Platform SDKs.

### 1. Generate Library

```bash
npx nx g @nx/angular:library libs/business/new-business-sdk \
  --publishable --importPath=@treXis/business-new-sdk \
  --standalone=true --unitTestRunner=jest --linter=eslint
```

### 2. Create API Service

Create `libs/business/new-business-sdk/src/lib/new-business.api.ts`:

```typescript
import { Inject, Injectable, Provider } from '@angular/core';
import { 
  NEW_PLATFORM_SERVICE, 
  NewPlatformService,
  provideNewPlatformSdk 
} from '@treXis/platform-new-sdk';
// Import other platform dependencies as needed

// Define domain models
export interface BusinessEntity {
  id: string;
  name: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class NewBusinessApi {
  constructor(
    @Inject(NEW_PLATFORM_SERVICE) private platformService: NewPlatformService
  ) {}

  async initialize(): Promise<void> {
    await this.platformService.initialize();
  }

  async getEntities(): Promise<BusinessEntity[]> {
    if (!this.platformService.isReady()) {
      await this.initialize();
    }

    // Use platform service to fetch data
    const platformData = await this.platformService.getData();
    
    // Transform to business entities
    return [
      {
        id: '1',
        name: 'Business Entity 1',
        status: 'active',
        createdAt: new Date().toISOString()
      },
      {
        id: '2', 
        name: 'Business Entity 2',
        status: 'active',
        createdAt: new Date().toISOString()
      }
    ];
  }

  async getEntityById(id: string): Promise<BusinessEntity | null> {
    const entities = await this.getEntities();
    return entities.find(e => e.id === id) || null;
  }

  async createEntity(data: Partial<BusinessEntity>): Promise<BusinessEntity> {
    // Business logic for creating entities
    const newEntity: BusinessEntity = {
      id: Date.now().toString(),
      name: data.name || 'New Entity',
      status: 'active',
      createdAt: new Date().toISOString()
    };
    
    return newEntity;
  }
}

// Provider factory that includes platform dependencies
export function provideNewBusinessSdk(opts: { 
  platformConfig?: any;
  businessConfig?: any;
} = {}): Provider[] {
  return [
    // Include platform SDK providers
    ...provideNewPlatformSdk(opts.platformConfig),
    // Add business-specific providers
    {
      provide: 'NEW_BUSINESS_CONFIG',
      useValue: opts.businessConfig || {}
    }
  ];
}
```

### 3. Update Public API

Update `libs/business/new-business-sdk/src/public-api.ts`:

```typescript
export * from './lib/new-business.api';
export type { BusinessEntity } from './lib/new-business.api';
```

### 4. Add Tests

Create `libs/business/new-business-sdk/src/lib/new-business.api.spec.ts`:

```typescript
import { TestBed } from '@angular/core/testing';
import { NewBusinessApi, provideNewBusinessSdk } from './new-business.api';

describe('NewBusinessApi', () => {
  let service: NewBusinessApi;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideNewBusinessSdk()]
    });
    service = TestBed.inject(NewBusinessApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch entities', async () => {
    const entities = await service.getEntities();
    expect(entities).toHaveLength(2);
    expect(entities[0]).toHaveProperty('id');
    expect(entities[0]).toHaveProperty('name');
  });
});
```

## Creating a UI Library

UI Libraries are Angular components that consume Business SDKs.

### 1. Generate Library

```bash
npx nx g @nx/angular:library libs/ui/new-ui \
  --publishable --importPath=@treXis/ui-new-component \
  --standalone=true --unitTestRunner=jest --linter=eslint
```

### 2. Create Widget Component

Create `libs/ui/new-ui/src/lib/new-widget.component.ts`:

```typescript
import { Component, OnInit, inject, signal, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  NewBusinessApi, 
  BusinessEntity,
  provideNewBusinessSdk 
} from '@treXis/business-new-sdk';

@Component({
  selector: 'treXis-new-widget',
  standalone: true,
  imports: [CommonModule],
  providers: [
    // Self-contained providers - the MFE only imports this UI lib
    ...provideNewBusinessSdk({
      platformConfig: { endpoint: '/api' },
      businessConfig: { cache: true }
    })
  ],
  template: `
    <div class="widget-container">
      <header class="widget-header">
        <h1>{{ title || 'Business Entities' }}</h1>
        <button 
          *ngIf="!loading()" 
          (click)="refresh()"
          class="refresh-btn">
          Refresh
        </button>
      </header>

      <div *ngIf="loading()" class="loading">
        Loading entities...
      </div>

      <div *ngIf="error()" class="error">
        Error: {{ error() }}
      </div>

      <div *ngIf="!loading() && !error()" class="entities-list">
        <div 
          *ngFor="let entity of entities()" 
          class="entity-item"
          [class.inactive]="entity.status === 'inactive'"
          (click)="selectEntity(entity)">
          <div class="entity-info">
            <h3>{{ entity.name }}</h3>
            <span class="entity-status" [class]="entity.status">
              {{ entity.status }}
            </span>
          </div>
          <div class="entity-meta">
            <small>Created: {{ entity.createdAt | date:'short' }}</small>
          </div>
        </div>
      </div>

      <div *ngIf="selectedEntity()" class="selected-entity">
        <h4>Selected:</h4>
        <pre>{{ selectedEntity() | json }}</pre>
      </div>

      <footer class="widget-footer">
        <small>UI → @treXis/business-new-sdk</small>
      </footer>
    </div>
  `,
  styles: [`
    .widget-container {
      padding: 16px;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      font-family: system-ui, sans-serif;
    }

    .widget-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid #e5e7eb;
    }

    .widget-header h1 {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
    }

    .refresh-btn {
      padding: 6px 12px;
      background: #007acc;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    }

    .refresh-btn:hover {
      background: #005999;
    }

    .loading, .error {
      padding: 16px;
      text-align: center;
      border-radius: 4px;
    }

    .loading {
      background: #f0f9ff;
      color: #0369a1;
    }

    .error {
      background: #fef2f2;
      color: #dc2626;
    }

    .entity-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      margin-bottom: 8px;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .entity-item:hover {
      background-color: #f9fafb;
    }

    .entity-item.inactive {
      opacity: 0.6;
    }

    .entity-info h3 {
      margin: 0 0 4px 0;
      font-size: 14px;
      font-weight: 500;
    }

    .entity-status {
      font-size: 12px;
      padding: 2px 6px;
      border-radius: 12px;
      text-transform: uppercase;
    }

    .entity-status.active {
      background: #dcfce7;
      color: #166534;
    }

    .entity-status.inactive {
      background: #f3f4f6;
      color: #6b7280;
    }

    .entity-meta {
      font-size: 12px;
      color: #6b7280;
    }

    .selected-entity {
      margin-top: 16px;
      padding: 12px;
      background: #f8fafc;
      border-radius: 4px;
    }

    .selected-entity h4 {
      margin: 0 0 8px 0;
      font-size: 14px;
    }

    .selected-entity pre {
      font-size: 11px;
      margin: 0;
      white-space: pre-wrap;
    }

    .widget-footer {
      margin-top: 16px;
      padding-top: 8px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
      color: #6b7280;
    }
  `]
})
export class NewWidgetComponent implements OnInit {
  @Input() title?: string;

  private api = inject(NewBusinessApi);
  
  readonly entities = signal<BusinessEntity[]>([]);
  readonly selectedEntity = signal<BusinessEntity | null>(null);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  async ngOnInit() {
    await this.loadEntities();
  }

  async loadEntities() {
    this.loading.set(true);
    this.error.set(null);
    
    try {
      const entities = await this.api.getEntities();
      this.entities.set(entities);
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      this.loading.set(false);
    }
  }

  async refresh() {
    await this.loadEntities();
    this.selectedEntity.set(null);
  }

  selectEntity(entity: BusinessEntity) {
    this.selectedEntity.set(entity);
  }
}
```

### 3. Update Public API

Update `libs/ui/new-ui/src/public-api.ts`:

```typescript
export * from './lib/new-widget.component';
```

### 4. Add Tests

Create `libs/ui/new-ui/src/lib/new-widget.component.spec.ts`:

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewWidgetComponent } from './new-widget.component';

describe('NewWidgetComponent', () => {
  let component: NewWidgetComponent;
  let fixture: ComponentFixture<NewWidgetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewWidgetComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NewWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load entities on init', async () => {
    await component.ngOnInit();
    expect(component.entities().length).toBeGreaterThan(0);
  });
});
```

## Building and Testing Libraries

### Build Libraries

```bash
# Build all libraries
npx nx run-many -t build -p platform-new-sdk,business-new-sdk,ui-new-component

# Build specific library
npx nx build platform-new-sdk
```

### Test Libraries

```bash
# Test all libraries
npx nx run-many -t test -p platform-new-sdk,business-new-sdk,ui-new-component

# Test specific library
npx nx test ui-new-component
```

### Lint Libraries

```bash
npx nx lint platform-new-sdk
npx nx lint business-new-sdk
npx nx lint ui-new-component
```

## Integration Patterns

### Using UI Component in Remote

In your remote's entry component:

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewWidgetComponent } from '@treXis/ui-new-component';

@Component({
  selector: 'treXis-remote-entry',
  standalone: true,
  imports: [CommonModule, NewWidgetComponent],
  template: `
    <treXis-new-widget 
      title="Custom Title"
    />
  `
})
export class RemoteEntryComponent {}
```

### Customizing Providers

You can override default providers in the UI component:

```typescript
@Component({
  // ...
  providers: [
    ...provideNewBusinessSdk({
      platformConfig: { endpoint: '/custom-api' },
      businessConfig: { cache: false, timeout: 5000 }
    }),
    // Override specific services if needed
    { provide: 'CUSTOM_CONFIG', useValue: { theme: 'dark' } }
  ]
})
export class NewWidgetComponent {
  // ...
}
```

## Best Practices

1. **Separation of Concerns**: Keep platform, business, and UI concerns separate
2. **Provider Patterns**: Use provider factories for dependency injection
3. **Error Handling**: Implement proper error handling in all layers
4. **Testing**: Write comprehensive tests for each library
5. **TypeScript**: Use strict typing and interfaces
6. **Documentation**: Document public APIs and configuration options
