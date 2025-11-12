import plugin from 'tailwindcss/plugin';

export default plugin(({ addComponents }) => {
  addComponents({
    '.txb-shell': {
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--ds-gray-100, #f3f4f6)',
      '--sb-w': '96px',        // sidebar width default
      '--rail-max': '1080px',  // content rail
      '--gap': '16px'
    },

    '.txb-shell__header': {
      position: 'sticky',
      top: '0',
      zIndex: '30',
      background: 'var(--ds-surface-0, #fff)',
      borderBottom: '1px solid var(--ds-gray-200, #e5e7eb)'
    },

    '.txb-shell__body': {
      flex: '1 1 0%',
      minHeight: '0',
      display: 'grid',
      gridTemplateColumns: 'var(--sb-w) 1fr'
    },

    '.txb-shell__sidebar': {
      background: 'var(--ds-surface-0, #fff)',
      borderRight: '1px solid var(--ds-gray-200, #e5e7eb)'
    },

    '.txb-shell__main': { overflow: 'auto' },

    '.txb-shell__container': {
      width: 'min(calc(100% - (var(--gap)*2)), var(--rail-max))',
      margin: 'var(--gap) auto 24px'
    },

    '@media (max-width: 720px)': {
      '.txb-shell': { '--sb-w': '72px', '--rail-max': '100%' }
    }
  });
});
