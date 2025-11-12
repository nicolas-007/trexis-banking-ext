import plugin from 'tailwindcss/plugin';

export default plugin(function({ addUtilities }) {
  addUtilities({
    '.txb-sr-only': {
      position: 'absolute',
      width: '1px',
      height: '1px',
      padding: 0,
      margin: '-1px',
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)',
      whiteSpace: 'nowrap',
      borderWidth: 0
    }
  });

  // Map a few typography helpers to token variables
  addUtilities({
    '.txb-text-body': {
      fontFamily: 'var(--ds-font-family)',
      fontSize: 'var(--ds-font-body-size)',
      fontWeight: 'var(--ds-font-body-weight)',
      color: 'var(--ds-text-primary)'
    },
    '.txb-text-caption': {
      fontSize: 'var(--ds-font-caption-size)',
      fontWeight: 'var(--ds-font-caption-weight)',
      color: 'var(--ds-text-secondary)'
    }
  });
});

