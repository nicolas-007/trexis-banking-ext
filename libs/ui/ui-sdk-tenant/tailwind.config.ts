import type { Config } from 'tailwindcss';
import { trexisTailwindPreset } from '@trexis/tailwind-preset';

export default {
  presets: [trexisTailwindPreset],
  content: [
    './src/**/*.{html,ts}',
    '../../**/*.component.{html,ts}',
  ],
  corePlugins: {
    preflight: false,
  },
} satisfies Config;


