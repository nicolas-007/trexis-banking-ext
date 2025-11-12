import plugin from 'tailwindcss/plugin';

export default plugin(function({ addComponents }) {
  addComponents({
    '.txb-card-list': { display: 'grid', gap: '0.75rem' },
    '.txb-card-row': {
      display: 'grid',
      gridTemplateColumns: '1fr auto auto',
      alignItems: 'center',
      gap: '0.5rem'
    },
    '.txb-card-row__main': { display: 'grid' },
    '.txb-card-row__title': { fontWeight: '600', color: 'var(--ds-text-primary)' },
    '.txb-card-row__subtle': { color: 'var(--ds-text-secondary)', fontSize: '0.875rem' },
    '.txb-card-row__right': { textAlign: 'right' },
    '.txb-card-row__amount': { fontWeight: '600' }
  });
});

