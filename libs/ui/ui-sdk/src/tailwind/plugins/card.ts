import plugin from 'tailwindcss/plugin';

export default plugin(function({ addComponents }) {
  addComponents({
    '.txb-card': {
      background: 'var(--ds-card-bg)',
      color: 'var(--ds-text-primary)',
      border: '1px solid var(--ds-card-border)',
      borderRadius: 'var(--ds-radius-lg)',
      boxShadow: 'var(--ds-card-shadow)',
      overflow: 'hidden'
    },
    
    // Variants - all use CSS variables for theming compatibility
    '.txb-card--hover:hover': {
      boxShadow: 'var(--ds-shadow-md)',
      transform: 'translateY(-1px)',
      transition: 'all 0.15s ease'
    },
    
    '.txb-card--elevated': {
      boxShadow: 'var(--ds-shadow-lg)'
    },
    
    '.txb-card--compact': {
      '--card-padding': 'var(--ds-space-sm)'
    },
    
    '.txb-card--spacious': {
      '--card-padding': 'var(--ds-space-lg)'
    },
    
    // Card elements
    '.txb-card__header': {
      padding: 'var(--card-padding, var(--ds-space-md)) var(--card-padding, var(--ds-space-md)) calc(var(--card-padding, var(--ds-space-md)) * 0.5)',
      borderBottom: '1px solid var(--ds-gray-200)'
    },
    
    '.txb-card__body': {
      padding: 'var(--card-padding, var(--ds-space-md))'
    },
    
    '.txb-card__footer': {
      padding: 'calc(var(--card-padding, var(--ds-space-md)) * 0.5) var(--card-padding, var(--ds-space-md)) var(--card-padding, var(--ds-space-md))',
      borderTop: '1px solid var(--ds-gray-200)'
    }
  });
});

