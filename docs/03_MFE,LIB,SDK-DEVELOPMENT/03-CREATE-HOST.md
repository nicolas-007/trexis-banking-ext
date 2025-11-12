# Creating a New Host Application

This guide walks through creating a new host application that can dynamically load micro-frontends.

## Prerequisites

- treXis Web App SDK workspace already set up
- Node.js 20+ installed
- npm (not pnpm)

## Step-by-Step Guide

### 1. Generate Angular Application

```bash
npx nx g @nx/angular:application apps/new-host-app \
  --style=scss --routing=true --bundler=esbuild \
  --unitTestRunner=jest --e2eTestRunner=playwright --ssr=false
```

### 2. Setup Native Federation (Dynamic Host)

```bash
npx nx g @angular-architects/native-federation:init \
  --project=new-host-app --type=dynamic-host --port=4400
```

### 3. Configure Application Builder Integration

```bash
npx nx g @angular-architects/native-federation:appbuilder \
  --project=new-host-app
```

### 4. Create Federation Manifest

```bash
mkdir -p apps/new-host-app/public/assets
```

Create `apps/new-host-app/public/assets/federation.manifest.json`:

```json
{
  "accounts-transactions": "http://localhost:4201/remoteEntry.json"
}
```

### 5. Update Main.ts for Federation Bootstrap

Replace `apps/new-host-app/src/main.ts`:

```typescript
import { initFederation } from '@angular-architects/native-federation';

(async () => {
  try {
    await initFederation('assets/federation.manifest.json');
    await import('./bootstrap');
  } catch (error) {
    console.error('Federation initialization failed:', error);
  }
})();
```

### 6. Setup Routing to Load Remote

Replace `apps/new-host-app/src/app/app.routes.ts`:

```typescript
import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const appRoutes: Routes = [
  {
    path: 'accounts-transactions',
    loadChildren: () =>
      loadRemoteModule({
        remoteName: 'accounts-transactions',
        exposedModule: './Routes'
      }).then((m: any) => m.routes)
  },
  { path: '', pathMatch: 'full', redirectTo: 'accounts-transactions' }
];
```

### 7. Clean Up App Component

Update `apps/new-host-app/src/app/app.component.html`:

```html
<router-outlet></router-outlet>
```

Update `apps/new-host-app/src/app/app.component.ts`:

```typescript
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  imports: [RouterModule],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'new-host-app';
}
```

### 8. Update Project Configuration

Ensure `apps/new-host-app/project.json` has correct serve configuration:

```json
{
  "targets": {
    "serve-original": {
      "executor": "@angular/build:dev-server",
      "options": {
        "port": 4400
      },
      "configurations": {
        "development": {
          "buildTarget": "new-host-app:esbuild:development"
        },
        "production": {
          "buildTarget": "new-host-app:esbuild:production"
        }
      },
      "defaultConfiguration": "development"
    },
    "serve": {
      "executor": "@angular-architects/native-federation:build",
      "options": {
        "target": "new-host-app:serve-original:development",
        "dev": true,
        "port": 0
      }
    }
  }
}
```

## Testing Your New Host

1. **Start the remote first**:
   ```bash
   npx nx run accounts-transactions:serve
   ```

2. **Start your new host**:
   ```bash
   npx nx run new-host-app:serve
   ```

3. **Visit**: http://localhost:4400/accounts-transactions

You should see the accounts-transactions remote loaded within your new host!

## Adding More Remotes

To load additional remotes in your host:

1. **Update federation manifest** (`public/assets/federation.manifest.json`):
   ```json
   {
     "accounts-transactions": "http://localhost:4201/remoteEntry.json",
     "other-remote": "http://localhost:4202/remoteEntry.json"
   }
   ```

2. **Add route in app.routes.ts**:
   ```typescript
   {
     path: 'other-remote',
     loadChildren: () =>
       loadRemoteModule({
         remoteName: 'other-remote',
         exposedModule: './Routes'
       }).then((m: any) => m.routes)
   }
   ```

## Troubleshooting

- **Port conflicts**: Make sure your chosen port (4400) is not in use
- **Federation errors**: Ensure remotes are running before starting the host
- **Module resolution**: Check that federation.manifest.json URLs are correct
- **Build errors**: Verify esbuild configuration in project.json
