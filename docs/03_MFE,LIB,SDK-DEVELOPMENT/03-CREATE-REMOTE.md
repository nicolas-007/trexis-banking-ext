# Creating a New Remote (Micro-Frontend)

This guide walks through creating a new remote module that can be dynamically loaded by host applications.

## Prerequisites

- treXis Web App SDK workspace already set up
- Node.js 20+ installed
- npm (not pnpm)

## Step-by-Step Guide

### 1. Generate Angular Application

```bash
npx nx g @nx/angular:application apps/new-remote \
  --style=scss --routing=true --bundler=esbuild \
  --unitTestRunner=jest --e2eTestRunner=playwright --ssr=false
```

### 2. Setup Native Federation (Remote)

```bash
npx nx g @angular-architects/native-federation:init \
  --project=new-remote --type=remote --port=4202
```

### 3. Configure Application Builder Integration

```bash
npx nx g @angular-architects/native-federation:appbuilder \
  --project=new-remote
```

### 4. Create Remote Entry Component

Create directory and component:

```bash
mkdir -p apps/new-remote/src/app/remote-entry
```

Create `apps/new-remote/src/app/remote-entry/remote-entry.component.ts`:

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// Import your UI component here when ready
// import { YourWidgetComponent } from '@treXis/ui-your-module';

@Component({
  selector: 'treXis-remote-entry',
  standalone: true,
  imports: [CommonModule], // Add YourWidgetComponent here when ready
  template: `
    <div style="padding:16px">
      <h2>New Remote Loaded!</h2>
      <p>This remote is working correctly.</p>
      <!-- Replace with your UI component: -->
      <!-- <your-widget-component /> -->
    </div>
  `
})
export class RemoteEntryComponent {}
```

### 5. Create Entry Routes

Create `apps/new-remote/src/app/remote-entry/entry.routes.ts`:

```typescript
import { Routes } from '@angular/router';
import { RemoteEntryComponent } from './remote-entry.component';

export const routes: Routes = [{ path: '', component: RemoteEntryComponent }];
```

### 6. Configure Federation

Create `apps/new-remote/federation.config.js`:

```javascript
const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'new-remote',
  exposes: {
    './Routes': './apps/new-remote/src/app/remote-entry/entry.routes.ts'
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' })
  },
  skip: [/^@angular-devkit\//, /^@nx\//, /^@nrwl\//, /^@types\//, /^esbuild$/, /^typescript$/, /^webpack$/]
});
```

### 7. Update App Routes

Replace `apps/new-remote/src/app/app.routes.ts`:

```typescript
import { Routes } from '@angular/router';
import { RemoteEntryComponent } from './remote-entry/remote-entry.component';

export const routes: Routes = [
  { path: '', component: RemoteEntryComponent }
];
```

### 8. Clean Up App Component

Update `apps/new-remote/src/app/app.component.html`:

```html
<router-outlet></router-outlet>
```

Update `apps/new-remote/src/app/app.component.ts`:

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
  title = 'new-remote';
}
```

### 9. Update Project Configuration

Ensure `apps/new-remote/project.json` has correct configuration:

```json
{
  "targets": {
    "esbuild": {
      "executor": "@angular-architects/native-federation:build",
      "options": {
        "target": "new-remote:esbuild-original:development",
        "dev": true,
        "browser": "apps/new-remote/src/main.ts"
      }
    },
    "serve": {
      "executor": "@angular-architects/native-federation:build",
      "options": {
        "target": "new-remote:serve-original:development",
        "dev": true,
        "port": 0
      }
    },
    "serve-original": {
      "executor": "@angular/build:dev-server",
      "options": {
        "port": 4202
      },
      "configurations": {
        "development": {
          "buildTarget": "new-remote:esbuild:development"
        }
      }
    }
  }
}
```

## Testing Your New Remote

### 1. Test Remote Standalone

```bash
npx nx run new-remote:serve
```

Visit: http://localhost:4202

You should see your remote's content.

### 2. Test Remote from Host

1. **Update host's federation manifest** (e.g., `apps/small-business-banking/public/assets/federation.manifest.json`):
   ```json
   {
     "accounts-transactions": "http://localhost:4201/remoteEntry.json",
     "new-remote": "http://localhost:4202/remoteEntry.json"
   }
   ```

2. **Add route in host's app.routes.ts**:
   ```typescript
   {
     path: 'new-remote',
     loadChildren: () =>
       loadRemoteModule({
         remoteName: 'new-remote',
         exposedModule: './Routes'
       }).then((m: any) => m.routes)
   }
   ```

3. **Start both applications**:
   ```bash
   # Terminal 1
   npx nx run new-remote:serve
   
   # Terminal 2  
   npx nx run small-business-banking:serve
   ```

4. **Visit**: http://localhost:4200/new-remote

## Integrating UI Components

Once you have a UI library component ready:

### 1. Update Remote Entry Component

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { YourWidgetComponent } from '@treXis/ui-your-module';

@Component({
  selector: 'treXis-remote-entry',
  standalone: true,
  imports: [CommonModule, YourWidgetComponent],
  template: `<your-widget-component />`
})
export class RemoteEntryComponent {}
```

### 2. Ensure UI Library is Built

```bash
npx nx build ui-your-module
```

## Exposing Additional Modules

You can expose more than just routes. Update `federation.config.js`:

```javascript
module.exports = withNativeFederation({
  name: 'new-remote',
  exposes: {
    './Routes': './apps/new-remote/src/app/remote-entry/entry.routes.ts',
    './Component': './apps/new-remote/src/app/remote-entry/remote-entry.component.ts',
    './Service': './apps/new-remote/src/app/shared/some-service.ts'
  },
  // ... rest of config
});
```

## Troubleshooting

- **Build errors**: Ensure all imported libraries are built
- **Federation errors**: Check federation.config.js syntax
- **Port conflicts**: Make sure port 4202 is available
- **Module resolution**: Verify exposed module paths are correct
- **Host integration**: Ensure host's federation manifest includes your remote
