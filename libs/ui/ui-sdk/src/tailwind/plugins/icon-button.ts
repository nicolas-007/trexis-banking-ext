import plugin from 'tailwindcss/plugin';

export default plugin(function({ addComponents }) {
  addComponents({
    '.txb-icon-btn': {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: '2.25rem', height: '2.25rem',
      borderRadius: '9999px',
      color: 'var(--ds-text-inverse, currentColor)'
    }
  });
});

