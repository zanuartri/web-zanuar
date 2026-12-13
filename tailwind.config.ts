import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-paper)',
        surface: 'var(--color-surface)',
        sunken: 'var(--color-sunken)',
        chip: 'var(--color-chip)',
        ink: 'var(--color-ink)',
        'ink-soft': 'var(--color-ink-soft)',
        'ink-muted': 'var(--color-ink-muted)',
        line: 'var(--color-line)',
        'line-strong': 'var(--color-line-strong)',
        connector: 'var(--color-connector)',
        accent: 'var(--color-accent)',
        'on-accent': 'var(--color-on-accent)',
        'on-ink': 'var(--color-on-ink)',
      },
      borderRadius: {
        lg: 'var(--radius-lg)',
        md: 'var(--radius-md)',
        pill: 'var(--radius-pill)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      transitionDuration: {
        fast: 'var(--motion-fast)',
        base: 'var(--motion-base)',
      },
      transitionTimingFunction: {
        out: 'var(--motion-ease)',
      },
    },
  },
  plugins: [],
};

export default config;
