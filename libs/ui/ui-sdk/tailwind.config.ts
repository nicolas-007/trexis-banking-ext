import type { Config } from 'tailwindcss';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { trexisTailwindPreset } from '@trexis/tailwind-preset';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default {
  presets: [trexisTailwindPreset],
  content: [
    join(__dirname, './src/**/*.{html,ts,css,scss}'),
    join(__dirname, '../../apps/**/*.{html,ts,css,scss}'),
    join(__dirname, '../../libs/**/*.{html,ts,css,scss}'),
  ],
  corePlugins: { preflight: true },
  // safelist: [
  //   // Color utilities we want at runtime
  //   { pattern: /^bg-(brand|gray)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
  //   { pattern: /^text-(brand|gray)-(50|100|200|300|400|500|600|700|800|900|950)$/ },
  //   { pattern: /^text-accent-(50|100|200|300|400|500|600|700|800|900|950)$/ },   // keep accent classes
  //   { pattern: /^border-(brand|gray|accent)-(50|100|200|300|400|500|600|700|800|900|950)$/ },

  //   // surface + text token helpers used by MFEs/SDK
  //   { pattern: /^bg-surface-(0|50|100|200|300|400|500|600|700|800|900)$/ },
  //   { pattern: /^border-surface-(0|50|100|200|300|400|500|600|700|800|900)$/ },
  //   { pattern: /^text-text-(primary|secondary|inverse)$/ },

  //   // Rings used in focus/active
  //   'ring-2','ring-inset','ring-offset-2',
  //   'focus-visible:ring-2','focus-visible:ring-inset','focus-visible:ring-offset-2',
  //   'ring-brand-500','focus-visible:ring-brand-500',

  //   // Common layout/text utilities used by consumers
  //   'flex','inline-flex','items-center','justify-between','justify-center','text-right',
  //   'grid','grid-cols-1','sm:grid-cols-2','grid-rows-[72px_auto]',
  //   'gap-1','gap-1.5','gap-2','gap-3','gap-4',
  //   'p-4','p-5','px-3','px-4','py-1','py-2','py-3','mb-4',
  //   'h-11','h-14','h-9','h-[72px]','w-9',
  //   'rounded','rounded-lg','rounded-full',
  //   'text-xs','text-sm','text-base','text-lg','text-3xl','font-bold','tracking-tight',
  //   'uppercase','leading-normal','select-none','sticky','top-0','top-11',
  //   'hover:shadow-md','shadow-sm','shadow','shadow-md','transition','transition-opacity','transition-colors',
  //   'hover:opacity-80', 'rounded-tl', 'rounded-bl',

  //   //exact arbitrary values used in your sidebar/header (since content may not scan MFEs)
  //   'w-20','h-[292px]','h-[688px]','w-[25px]','h-[25px]',
  //   'gap-[5px]','px-[25.5px]','rounded-[23px]',
  //   'ml-[-12.5px]','mr-[-12.5px]','ml-[-20px]','mr-[-20px]','ml-[-9px]','mr-[-9px]',
  //   'text-[9px]','tracking-[0.18px]',
  //   'bg-white/10','hover:bg-white/10',
  //   'shadow-[0_4px_20px_rgba(0,0,0,0.10)]', 'rounded-r-none', 'rounded-[4px_0_0_4px]',

  //   // SVG/graphics helpers you already had
  //   'fill-none','stroke-brand-500','stroke-[3]',

  //   // Data state variants you're using
  //   'data-[active=true]:bg-brand-50','data-[active=true]:text-brand-700','data-[active=true]:border-brand-200',
  //   'data-[active=true]:ring-2','data-[active=true]:ring-brand-500','data-[active=true]:ring-offset-2',

  //   // --- Header-specific additions ---
  //   'w-full', 'max-w-screen-2xl', 'mx-auto', 'px-3', 'sm:px-4',
  //   'inline-flex', 'gap-[15px]',
  //   'h-[29px]', 'rounded-[23px]', 'hover:bg-gray-100/70', 'transition-colors',
  //   'w-6','h-6','w-5','h-5','w-4','h-4','w-[25px]','h-[25px]',
  //   'w-[28%]','h-[60%]','w-[84%]','h-[76%]','w-[85.71%]',
  //   'relative','absolute','inset-0','translate-x-[16%]','translate-y-[12%]',
  //   'top-0','left-0','h-full','opacity-80',
  //   'text-xs','font-medium','rounded',
  //   'hover:opacity-70','transition-opacity','duration-200',
  //   'shrink-0','min-w-0','truncate','focus:outline-none','focus-visible:ring-2','focus-visible:ring-offset-2',
  //   'bg-info-50','border-info-600','text-info-600','focus-visible:ring-info-600',
  //   'bg-success-50','border-success-600','text-success-600','focus-visible:ring-success-600',
  //   'bg-warning-50','border-warning-600','text-warning-600','focus-visible:ring-warning-600',
  //   'bg-error-50','border-error-600','text-error-600','focus-visible:ring-error-600',
  //   'bg-card-rail'
  // ]
  // Keep only necessary arbitrary value utilities which JIT can't see in content
  safelist: [
    'w-screen','h-[100dvh]','max-w-screen','max-h-[100dvh]',
    'sm:w-[90vw]','md:w-3/4','lg:w-[420px]','w-[1024px]',
    'h-[940px]','h-[90vh]','m-0','rounded-none','border-none',
    'shadow-none','bg-transparent','flex','flex-col',
    
    // Responsive layout utilities (ensure variants are available)
    { pattern: /(w|basis)-(full|1\/2|1\/3|2\/3|1\/4|3\/4)/, variants: ['sm','md','lg','xl'] },
    { pattern: /(grid-cols)-(1|2|3|4)/, variants: ['sm','md','lg','xl'] },
    { pattern: /(flex|inline-flex|grid)/, variants: ['sm','md','lg','xl'] },
    { pattern: /(flex-wrap|flex-nowrap)/, variants: ['sm','md','lg','xl'] },
    { pattern: /gap-(0|0\.5|1|1\.5|2|2\.5|3|4|5|6)/, variants: ['sm','md','lg','xl'] },
    
    // Arbitrary values at runtime with responsive variants
    { pattern: /^(w|basis)-\[(.+)\]$/, variants: ['sm','md','lg','xl'] }
  ]
} satisfies Config;
