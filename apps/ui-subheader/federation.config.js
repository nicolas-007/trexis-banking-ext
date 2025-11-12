const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({

  name: 'ui-subheader',

  exposes: {
    './Subheader': './apps/ui-subheader/src/app/exposed-subheader.ts',
    './AccountsHero': './apps/ui-subheader/src/app/subheaders/accounts-hero.component.ts',
    './PaymentsHero': './apps/ui-subheader/src/app/subheaders/payments-hero.component.ts'
  },

  shared: {
    // Core Angular packages with all internal modules
    '@angular/core': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/core/primitives/signals': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/core/primitives/di': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/core/primitives/event-dispatch': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/core/rxjs-interop': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/common': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/common/http': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/router': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/platform-browser': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/platform-browser-dynamic': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/platform-browser/animations': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/platform-browser/animations/async': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/forms': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/cdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/animations': { singleton: true, strictVersion: false, requiredVersion: 'auto' },

    // RxJS
    'rxjs': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    'rxjs/operators': { singleton: true, strictVersion: false, requiredVersion: 'auto' },

    // Zone.js
    'zone.js': { singleton: true, strictVersion: false, requiredVersion: 'auto' },

    // GraphQL specific
    'apollo-angular': { singleton: true, strictVersion: false },
    'apollo-angular/http': { singleton: true, strictVersion: false },
    'graphql': { singleton: true, strictVersion: false },

    // UI and theme packages
    '@trexis/ui-sdk': { singleton: true, strictVersion: false },
    '@trexis/ui-dialog-sdk': { singleton: true, strictVersion: false },
    '@trexis/ui-toast-sdk': { singleton: true, strictVersion: false },
    '@trexis/theme-system-config': { singleton: true, strictVersion: false },
    '@trexis/ui-theme-trexis': { singleton: true, strictVersion: false },
    '@trexis/ui-theme-zifi': { singleton: true, strictVersion: false },

    // PrimeNG singletons
    'primeng/api': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    'primeng/dynamicdialog': { singleton: true, strictVersion: false, requiredVersion: 'auto' },

    // Platform and business libraries
    '@trexis/platform-identity-shared-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/platform-api-client-graphql-shared-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/business-accounts-transactions-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/business-workspace-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto', includeSecondaries: true, eager: true },
    '@trexis/domain-accounts-transactions-models': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/business-user-profile-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/domain-user-profile-models': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    'angular-auth-oidc-client': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/domain-workspace-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/platform-foundation-error-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/platform-foundation-entitlements-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/platform-foundation-feature-flags-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/platform-foundation-mfa-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/business-payments-sdk': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@trexis/ui-features-sub-header-ui': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
  },

  skip: [
    /^tailwindcss$/,
    /^tailwindcss-primeui$/,
    /^postcss$/,
    /^autoprefixer$/,
    /^jiti$/,
    // common Node/build-time libs you never want in the browser
    /^esbuild$/, /^typescript$/, /^webpack$/,
    /^@angular-devkit\//, /^@nx\//, /^@nrwl\//, /^@types\//,
    // rxjs modules not needed at runtime
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    // Skip Apollo testing and Node.js specific packages
    'relay-runtime',
    '@graphql-tools/schema',
    '@graphql-tools/merge',
    '@graphql-tools/utils',
    // Skip Apollo Client and all related packages
    '@apollo/client',
    'apollo-angular',
    'graphql',
    // Skip PrimeNG packages that have no entry points
    '@primeng/themes/types',
    'primeicons',
    // Keep UI feature/tenant packages local to the remote
    /^@trexis\/ui-features-/,
    /^@trexis\/tenants-/,
  ]

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0
  
});
