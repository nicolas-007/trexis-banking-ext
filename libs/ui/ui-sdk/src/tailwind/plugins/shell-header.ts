import plugin from 'tailwindcss/plugin';

export default plugin(function({ addComponents }) {
  addComponents({
    '.txb-shell-header': {
      background: 'var(--ds-brand-500)',
      color: 'var(--ds-text-inverse)',
      borderRadius: '0',
      padding: '.5rem 1rem',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      alignItems: 'center'
    },
    '.txb-header__brand': { display: 'flex', alignItems: 'center', gap: '.5rem' },
    '.txb-actions': { display: 'inline-flex', alignItems: 'center', gap: '0.75rem' },
    '.txb-company-pill': {
      display: 'inline-flex', alignItems: 'center', gap: '.35rem',
      padding: '.35rem .75rem',
      background: '#fff', color: 'var(--ds-text-primary)',
      borderRadius: '9999px', fontWeight: '600'
    },
    '.txb-logo': {
      display: 'inline-block',
      backgroundImage: 'var(--ds-logo-header)',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'contain',
      width: 'var(--ds-logo-header-w, 120px)',
      height: 'var(--ds-logo-header-h, 28px)'
    }
  });
});

