/** @type {import('tailwindcss').Config} */

// helpers
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const scale = (fam) => ({
  50: v(`${fam}-50`), 100: v(`${fam}-100`), 200: v(`${fam}-200`),
  300: v(`${fam}-300`), 400: v(`${fam}-400`), 500: v(`${fam}-500`),
  600: v(`${fam}-600`), 700: v(`${fam}-700`), 800: v(`${fam}-800`),
  900: v(`${fam}-900`), 950: v(`${fam}-950`),
});

module.exports = {
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      black: '#000',
      white: '#fff',

      // Tailwind color families (variable-backed)
      slate:   scale('slate'),   gray:   scale('gray'),   zinc:   scale('zinc'),
      neutral: scale('neutral'), stone:  scale('stone'),
      red:     scale('red'),     orange: scale('orange'), amber:  scale('amber'),
      yellow:  scale('yellow'),  lime:   scale('lime'),   green:  scale('green'),
      emerald: scale('emerald'), teal:   scale('teal'),   cyan:   scale('cyan'),
      sky:     scale('sky'),     blue:   scale('blue'),   indigo: scale('indigo'),
      violet:  scale('violet'),  purple: scale('purple'), fuchsia: scale('fuchsia'),
      pink:    scale('pink'),    rose:   scale('rose'),

      // Semantics (variable-backed)
      primary: scale('primary'),
      success: scale('success'),
      warning: scale('warning'),
      danger:  scale('danger'),
      info:    scale('info'),
      surface: scale('surface'),
    },

    fontFamily: {
      // consumed from CSS variable
      sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    borderRadius: {
      none: '0',
      sm:  'calc(var(--radius, 0.5rem) - 0.125rem)',
      DEFAULT: 'var(--radius, 0.5rem)',
      md:  'calc(var(--radius, 0.5rem) + 0.125rem)',
      lg:  'calc(var(--radius, 0.5rem) + 0.25rem)',
      xl:  'calc(var(--radius, 0.5rem) + 0.5rem)',
      '2xl':'calc(var(--radius, 0.5rem) + 0.75rem)',
      full: '9999px',
    },
  },
};
