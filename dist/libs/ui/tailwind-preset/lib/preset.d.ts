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
export declare const trexisTailwindPreset: {
    darkMode: ["class", ".app-dark"];
    theme: {
        screens: {
            sm: string;
            md: string;
            lg: string;
            xl: string;
            '2xl': string;
        };
        extend: {
            fontFamily: {
                sans: [string, string, string];
            };
            colors: {
                brand: {
                    [k: string]: string;
                };
                gray: {
                    [k: string]: string;
                };
                accent: {
                    50: string;
                    100: string;
                    200: string;
                    300: string;
                    400: string;
                    500: string;
                    600: string;
                    700: string;
                    800: string;
                    900: string;
                    950: string;
                };
                success: {
                    50: string;
                    600: string;
                };
                warning: {
                    50: string;
                    600: string;
                };
                error: {
                    50: string;
                    600: string;
                };
                info: {
                    50: string;
                    600: string;
                };
                surface: {
                    0: string;
                    50: string;
                    100: string;
                    150: string;
                    200: string;
                    300: string;
                    400: string;
                    500: string;
                    600: string;
                    700: string;
                    800: string;
                    900: string;
                };
                text: {
                    primary: string;
                    secondary: string;
                    inverse: string;
                };
                'card-rail': string;
                white: string;
                black: string;
                transparent: string;
                current: string;
            };
            borderRadius: {
                md: string;
                lg: string;
            };
            boxShadow: {
                sm: string;
                md: string;
                'focus-ring': string;
            };
        };
    };
    plugins: never[];
};
export default trexisTailwindPreset;
