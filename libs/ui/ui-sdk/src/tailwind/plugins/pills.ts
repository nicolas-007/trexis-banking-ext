import plugin from 'tailwindcss/plugin';

export default plugin(function({ addComponents }) {
  addComponents({
    '.txb-pill-group': { 
      display: 'inline-flex', 
      gap: 'var(--ds-space-sm, 0.5rem)' 
    },
    
    '.txb-pill': {
      appearance: 'none',
      background: 'var(--ds-surface-0)',
      border: '1px solid var(--ds-gray-400)',
      borderRadius: '999px',
      color: 'var(--ds-text-primary)',
      cursor: 'pointer',
      font: '500 14px/18px var(--ds-font-family)',
      padding: '0.25rem 0.75rem',
      transition: 'all 0.15s ease'
    },
    
    // State class (applied by component logic)
    '.txb-pill.is-active': {
      background: 'color-mix(in srgb, var(--ds-accent-500) 12%, white)',
      borderColor: 'var(--ds-accent-500)',
      color: 'var(--ds-accent-600)'
    },
    
    // Variants (applied via variant property)
    '.txb-pill--large': {
      fontSize: '16px',
      padding: '0.375rem 1rem'
    },
    
    '.txb-pill--small': {
      fontSize: '12px',
      padding: '0.125rem 0.5rem'
    },
    
    '.txb-pill--highlighted': {
      background: 'var(--ds-brand-50)',
      borderColor: 'var(--ds-brand-200)',
      color: 'var(--ds-brand-700)',
      fontWeight: '600'
    },
    
    // Hover states (theme-compatible)
    '.txb-pill:hover:not(.is-active)': {
      background: 'var(--ds-gray-50)',
      borderColor: 'var(--ds-gray-300)'
    }
  });
});

