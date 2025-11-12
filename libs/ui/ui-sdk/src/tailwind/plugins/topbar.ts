import plugin from 'tailwindcss/plugin';

export default plugin(function({ addComponents }) {
	addComponents({
		/* Theme-aware topbar container */
		'.resize-container-6': {
			minHeight: '200px',
		},

		/* Main topbar with brand styling */
		'.txb-topbar': {
			backgroundColor: 'var(--ds-surface-0, #ffffff)',
			color: 'var(--ds-text-primary, #111827)',
			borderBottom: '1px solid var(--ds-surface-200, #e5e7eb)'
		},
		'.txb-topbar--brand': {
			backgroundColor: 'var(--ds-brand-500, #0A2E3C)', /* Dark teal brand color */
			color: 'var(--ds-text-inverse, #ffffff)',
			// borderBottom: '1px solid var(--ds-accent-400, #00BCD4)' /* Cyan accent border */
		},
		'.txb-topbar--surface': {
			backgroundColor: 'var(--ds-surface-0, #ffffff)',
			color: 'var(--ds-text-primary, #111827)',
			borderBottom: '1px solid var(--ds-surface-200, #e5e7eb)'
		},

		/* Main topbar styling - responds to theme CSS variables */
		'.bg-surface-0': {
			backgroundColor: 'var(--ds-surface-0, #ffffff)'
		},
		'.bg-surface-50': {
			backgroundColor: 'var(--ds-surface-50, #f9fafb)'
		},
		'.bg-surface-100': {
			backgroundColor: 'var(--ds-surface-100, #f3f4f6)'
		},
		'.bg-surface-800': {
			backgroundColor: 'var(--ds-surface-800, #1f2937)'
		},
		'.bg-surface-900': {
			backgroundColor: 'var(--ds-surface-900, #111827)'
		},
		'.bg-surface-950': {
			backgroundColor: 'var(--ds-surface-950, #030712)'
		},

		'.text-surface-100': {
			color: 'var(--ds-surface-100, #f3f4f6)'
		},
		'.text-surface-300': {
			color: 'var(--ds-surface-300, #d1d5db)'
		},
		'.text-surface-400': {
			color: 'var(--ds-surface-400, #9ca3af)'
		},
		'.text-surface-500': {
			color: 'var(--ds-surface-500, #6b7280)'
		},
		'.text-surface-600': {
			color: 'var(--ds-surface-600, #4b5563)'
		},
		'.text-surface-700': {
			color: 'var(--ds-surface-700, #374151)'
		},
		'.text-surface-900': {
			color: 'var(--ds-surface-900, #111827)'
		},

		'.border-surface-200': {
			borderColor: 'var(--ds-surface-200, #e5e7eb)'
		},
		'.border-surface-700': {
			borderColor: 'var(--ds-surface-700, #374151)'
		},
		'.border-surface-800': {
			borderColor: 'var(--ds-surface-800, #1f2937)'
		},

		'.fill-surface-0': {
			fill: 'var(--ds-surface-0, #ffffff)'
		},
		'.fill-surface-900': {
			fill: 'var(--ds-surface-900, #111827)'
		},

		'.border-primary-300': {
			borderColor: 'var(--ds-primary-300, #93c5fd)'
		},
		'.border-primary-400': {
			borderColor: 'var(--ds-primary-400, #60a5fa)'
		},
		'.border-primary-500': {
			borderColor: 'var(--ds-primary-500, #3b82f6)'
		},

		/* Logo styling is handled by base plugin and brand-logo component */
	});
});

