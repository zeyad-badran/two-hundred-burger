import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

// Colours are CSS variables (see app/globals.css) so the public site and the
// staff screens (/kitchen, /admin) can share components with different palettes.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: 'clamp(1.25rem, 4vw, 2.5rem)',
      screens: { '2xl': '1360px' },
    },
    extend: {
      colors: {
        // Page ground + raised surfaces
        char: {
          DEFAULT: v('ground'),
          soft: v('ground-soft'),
          surface: v('ground-surface'),
          line: v('ground-line'),
          dark: v('ground-surface'),
          hover: v('ground-surface'),
        },
        // Errors / urgency
        ember: { DEFAULT: v('ember'), dark: v('ember-dark'), light: v('ember-light') },
        // Main action colour
        sear: { DEFAULT: v('sear'), dark: v('sear-dark'), light: v('sear-light') },
        // Text
        cream: { DEFAULT: v('ink'), muted: v('ink-muted'), dim: v('ink-dim') },
        // Public site, taken from the restaurant's black, red and cheddar packaging.
        // crust and ketchup: big fields. paper: reading surfaces. cheese: things to press.
        paper: { DEFAULT: '#F3DFC0', light: '#FFF8EC' },
        ketchup: { DEFAULT: '#B01217', dark: '#8E0C11' },
        cheese: '#FFB627',
        crust: '#14100E',
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        ticket: ['var(--font-ticket)', 'var(--font-body)', 'ui-sans-serif', 'sans-serif'],
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.625rem',
        sm: '0.375rem',
        // Domed top, flat base: the silhouette of a bun
        bun: '4.5rem 4.5rem 1rem 1rem',
        'bun-sm': '3rem 3rem 0.75rem 0.75rem',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    // Wide enough for two columns: laptops, and tablets or windows that are not taller than they are wide
    plugin(({ addVariant }) => {
      addVariant('side', '@media (min-width: 1024px), (min-width: 768px) and (min-aspect-ratio: 1/1)');
      addVariant('short', '@media (max-height: 720px)');
      // Tall enough to pin a section while scrolling (not a phone on its side), and motion is welcome
      addVariant('pin', '@media (min-height: 481px) and (prefers-reduced-motion: no-preference)');
    }),
  ],
};

export default config;
