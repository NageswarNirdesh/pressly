import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';
import typography from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        // Heading: serif for editorial newspaper feel
        serif: ['Georgia', 'Cambria', ...defaultTheme.fontFamily.serif],
        // Body: clean system sans
        sans: ['system-ui', '-apple-system', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        // Accent — single brand color, swap this per client if needed
        accent: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6', // primary accent
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '72ch',
            lineHeight: '1.75',
            color: '#111827',
            a: { color: '#2563eb', textDecoration: 'underline' },
            'h1,h2,h3,h4': { fontFamily: 'Georgia, Cambria, serif', fontWeight: '700' },
          },
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
