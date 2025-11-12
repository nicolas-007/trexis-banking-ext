// Helper: var() mapping for CSS variable tokens
const mapScale = (keys, prefix) => Object.fromEntries(keys.map(k => [k, `var(--${prefix}-${k})`]));
const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
/**
 * Tailwind CSS preset for treXis design system.
 *
 * This preset provides:
 * - Theme tokens mapped to CSS variables (--ds-*)
 * - Color scales (brand, gray, accent, semantic colors)
 * - Surface and text tokens
 * - Border radius and shadow utilities
 * - Dark mode support
 *
 * Tenants can use this preset to get the same Tailwind utilities
 * as @trexis/ui-sdk without needing access to ui-sdk's Tailwind config.
 */
const trexisTailwindPreset = {
    darkMode: ['class', '.app-dark'],
    theme: {
        screens: {
            sm: '640px',
            md: '768px',
            lg: '1024px',
            xl: '1280px',
            '2xl': '1536px'
        },
        extend: {
            fontFamily: {
                sans: ['var(--ds-font-family)', 'system-ui', 'sans-serif'],
            },
            colors: {
                brand: mapScale(shades, 'ds-brand'),
                gray: mapScale(shades, 'ds-gray'),
                // Accent tokens - can be overridden per tenant theme
                accent: {
                    50: 'var(--ds-accent-50,  var(--ds-brand-50))',
                    100: 'var(--ds-accent-100, var(--ds-brand-100))',
                    200: 'var(--ds-accent-200, var(--ds-brand-200))',
                    300: 'var(--ds-accent-300, var(--ds-brand-300))',
                    400: 'var(--ds-accent-400, var(--ds-brand-400))',
                    500: 'var(--ds-accent-500)', // Trexis teal / ZiFi purple
                    600: 'var(--ds-accent-600)', // darker accent
                    700: 'var(--ds-accent-700, var(--ds-brand-700))',
                    800: 'var(--ds-accent-800, var(--ds-brand-800))',
                    900: 'var(--ds-accent-900, var(--ds-brand-900))',
                    950: 'var(--ds-accent-950, var(--ds-brand-950))',
                },
                // Semantic colors
                success: {
                    50: 'var(--ds-success-50)',
                    600: 'var(--ds-success-600)'
                },
                warning: {
                    50: 'var(--ds-warning-50)',
                    600: 'var(--ds-warning-600)'
                },
                error: {
                    50: 'var(--ds-error-50)',
                    600: 'var(--ds-error-600)'
                },
                info: {
                    50: 'var(--ds-info-50)',
                    600: 'var(--ds-info-600)'
                },
                // Surface tokens (commonly used in MFEs)
                surface: {
                    0: 'var(--ds-surface-0)',
                    50: 'var(--ds-app-background, #F5F5F5)',
                    100: 'var(--ds-gray-100)',
                    150: 'var(--ds-surface-150, #D9D9D9)',
                    200: 'var(--ds-gray-200)',
                    300: 'var(--ds-gray-300)',
                    400: 'var(--ds-gray-400)',
                    500: 'var(--ds-gray-500)',
                    600: 'var(--ds-gray-600)',
                    700: 'var(--ds-gray-700)',
                    800: 'var(--ds-gray-800)',
                    900: 'var(--ds-gray-900)',
                },
                // Text tokens
                text: {
                    primary: 'var(--ds-text-primary)',
                    secondary: 'var(--ds-text-secondary)',
                    inverse: 'var(--ds-text-inverse)',
                },
                // Card rail color
                'card-rail': 'var(--ds-card-rail-color, var(--ds-accent-500))',
                // Standard colors
                white: '#ffffff',
                black: '#101828',
                transparent: 'transparent',
                current: 'currentColor'
            },
            borderRadius: {
                md: 'var(--ds-radius-md, 12px)',
                lg: 'var(--ds-radius-lg, 16px)'
            },
            boxShadow: {
                sm: 'var(--ds-shadow-sm, 0 1px 2px rgba(0,0,0,.05))',
                md: 'var(--ds-shadow-md, 0 4px 10px rgba(0,0,0,.08))',
                'focus-ring': 'var(--ds-focus-ring-shadow, 0 0 0 2px rgba(10,46,60,0.2))'
            }
        }
    },
    plugins: []
};

/**
 * Generated bundle index. Do not edit.
 */

export { trexisTailwindPreset };
//# sourceMappingURL=trexis-tailwind-preset.mjs.map
