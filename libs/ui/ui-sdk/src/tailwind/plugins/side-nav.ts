import plugin from 'tailwindcss/plugin';

export default plugin(function({ addComponents }) {
  addComponents({
    '.txb-side-nav': {
      width: '6rem',
      minHeight: '100dvh',
      background: 'var(--ds-surface-0)',
      borderRight: '1px solid var(--ds-gray-200)',
      position: 'sticky',
      top: '0',
      display: 'flex',
      flexDirection: 'column',
      userSelect: 'none'
    },
    '.txb-side-item': {
      display: 'grid',
      gridTemplateRows: 'auto auto',
      justifyItems: 'center',
      alignItems: 'center',
      gap: '.5rem',
      padding: '1.25rem .25rem',
      textDecoration: 'none',
      color: 'var(--ds-gray-600)',
      textTransform: 'uppercase',
      letterSpacing: '.06em',
      fontWeight: '700',
      fontSize: '.75rem',
      position: 'relative',
      outline: 'none'
    },
    '.txb-side-item .pi': { fontSize: '1.75rem', color: 'var(--ds-brand-700)', lineHeight: '1' },
    '.txb-side-item:hover, .txb-side-item:focus-visible': { color: 'var(--ds-accent-500)' },
    '.txb-side-item:hover .pi, .txb-side-item:focus-visible .pi': { color: 'var(--ds-accent-500)' },
    '.txb-side-item.is-active': {
      color: 'var(--ds-accent-500)',
      background: 'var(--ds-gray-100)',
      boxShadow: 'inset 0 -1px 0 var(--ds-gray-200), inset 0 1px 0 var(--ds-gray-200)'
    },
    '.txb-side-item.is-active .pi': { color: 'var(--ds-accent-500)' },
    '.txb-side-item.is-active::before': {
      content: '""',
      position: 'absolute',
      left: '0', top: '0', bottom: '0', width: '4px',
      background: 'var(--ds-accent-500)',
      borderRadius: '0 4px 4px 0'
    },
    '.txb-side-fade': {
      height: '56px',
      background: 'linear-gradient(to bottom, rgba(0,0,0,.08), transparent)',
      opacity: '.15',
      borderTop: '1px solid var(--ds-gray-200)'
    }
  });
});

