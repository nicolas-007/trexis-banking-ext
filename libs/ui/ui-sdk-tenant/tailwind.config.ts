import type { Config } from 'tailwindcss';
import preset from '@trexis/tailwind-preset';

export default {
  presets: [preset],
  content: [
    './src/**/*.{html,ts}',
    '../../**/*.component.{html,ts}',
  ],
  corePlugins: {
    preflight: false,
  },
} satisfies Config;


