import type { Config } from 'tailwindcss'

/** Tokens are RGB channels so opacity modifiers such as text-ink/70 keep working. */
const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#12214C',
          light: '#1A2D61',
          mid: '#1C3066',
          deep: '#0C1D4C',
          night: '#0A1638',
        },
        gold: { DEFAULT: '#F0D030' },
        paper: {
          DEFAULT: token('--c-paper'),
          deep: token('--c-paper-deep'),
          raised: token('--c-paper-raised'),
        },
        ink: {
          DEFAULT: token('--c-ink'),
          soft: token('--c-ink-soft'),
          faint: token('--c-ink-faint'),
        },
        wax: {
          DEFAULT: '#F0D030',
          deep: '#C6A61E',
        },
        hairline: 'var(--hairline)',
      },
      /* Gold fills stay the brand yellow. Gold text and lines darken on light surfaces. */
      textColor: {
        wax: token('--c-accent-text'),
        paper: '#12214C',
      },
      borderColor: {
        wax: token('--c-accent-line'),
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-source)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-source)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
