## Libs submodule: clone, develop, consume

This workspace uses `libs/` as a git submodule to host shared UI/SDK libraries (e.g., `ui-sdk`, `ui-toast-sdk`, `ui-primeng-host`, etc.). This guide covers how to clone with submodules, develop inside `libs/`, and consume the packages in host MFEs.

### 1) Clone the repo with submodules

```bash
git clone --recurse-submodules <repo-url>
# If you already cloned without submodules:
git submodule update --init --recursive
```

To pull submodule updates later:

```bash
git pull
git submodule update --recursive --remote
```

If you are on a feature branch in the parent repo and also need a feature branch in the submodule, cd into `libs` and checkout the appropriate branch there too.

### 2) Workspace layout (high‑level)

- `apps/*` – MFEs and demo hosts
- `libs/*` – submodule containing shared libraries
  - `ui/ui-sdk` – atomic design system + organisms
  - `ui/ui-primeng-host` – PrimeNG host adapters (e.g., toast)
  - `ui/ui-toast-sdk` – toast abstractions and tokens
  - `ui/ui-dialog-sdk` – legacy dialog abstractions
  - other feature libraries

Each library is an Nx project with its own `ng-package.json` and `src/index.ts` barrel.

### 3) Install and run locally

```bash
npm install
# Run a specific app
npm run serve:payments
# Or multiple remotes
npm run serve:all
```

If you changed code under `libs/`, no publish is required to see updates in local apps—Nx references the libraries from source.

### 4) Building specific libs (optional)

```bash
npx nx build ui-sdk
npx nx build ui-toast-sdk
npx nx build ui-primeng-host
```

Outputs land under `dist/libs/...`. This is useful if you want to verify packaging or run a local Verdaccio publish (see below).

### 5) Optional: publish to a local registry (Verdaccio)

This repo provides helper scripts for local publish/testing of versioned packages.

```bash
# Start local registry
npm run verdaccio:start
# Point npm to local registry
npm run registry:local

# Build the libs you want to publish
npx nx build ui-sdk ui-toast-sdk ui-primeng-host

# From the workspace root, publish those dist packages
# (use your standard publish flow or a small script)
```

To switch back to the public registry:

```bash
npm run registry:reset
```

### 6) Using the overlay and toast utilities

- CDK dialog bridge (no PrimeNG dependency):
  - Provide once in your host bootstrap:
    ```ts
    import { provideTxbDialogBridge } from '@trexis/ui-sdk';
    providers: [ provideTxbDialogBridge() ]
    ```
  - Open overlays imperatively:
    ```ts
    import { TXB_DIALOG_OPEN, TxbCdkDialogComponent } from '@trexis/ui-sdk';
    const open = inject(TXB_DIALOG_OPEN);
    open(TxbCdkDialogComponent, {
      data: { component: AnyInnerComponent, props: { ... } },
      panelClass: ['cdk-overlay-dark-backdrop', 'bg-black/50'],
      closeOnBackdrop: true
    });
    ```

- PrimeNG toast host:
  - Provide host adapters (once per app):
    ```ts
    import { provideUiPrimengHost } from '@trexis/ui-primeng-host';
    providers: [ provideUiPrimengHost() ]
    ```
  - Render the host component in your shell (once):
    ```html
    <txb-primeng-toast-host />
    ```
  - Use `TxbToastService` everywhere:
    ```ts
    import { TxbToastService } from '@trexis/ui-sdk';
    const toast = inject(TxbToastService);
    toast.success('Saved.');
    toast.error('Oops.');
    toast.info('Heads up.');
    ```

- Prime dialog wrapper (if you prefer PrimeNG `p-dialog`):
  - Use the standalone `<txb-dialog-prime>` component from `@trexis/ui-sdk`, either with inline content or component mode.

### 7) Committing submodule changes

Changes inside `libs/` are separate commits in the submodule repo. Typical flow:

```bash
# Make edits under libs/...
git -C libs status
git -C libs add -A
git -C libs commit -m "feat(ui-sdk): add dialog-prime organism"
git -C libs push origin <your-branch>

# Now commit the submodule pointer in the parent repo
git add libs
git commit -m "chore: bump libs submodule pointer"
git push
```

If CI needs a specific tag/commit in `libs`, pin the submodule to that ref before pushing the parent.

### 8) Common issues

- Missing overlay backdrop opacity:
  - Ensure `panelClass` includes a dark backdrop class or the CDK default: `['cdk-overlay-dark-backdrop', 'bg-black/50']`.
- Mixed toast implementations:
  - Use `TxbToastService` exclusively. Register `provideUiPrimengHost()` and place `<txb-primeng-toast-host />` in your shell.
- Environment providers:
  - Use `provideTxbDialogBridge()` and `provideUiPrimengHost()` directly (no spread).


