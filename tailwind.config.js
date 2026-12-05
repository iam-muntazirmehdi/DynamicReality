import { palette } from './src/lib/palette.js'

/** @type {import('tailwindcss').Config} */
// Every color on the site comes from `palette` - no random colors.
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: { center: true, padding: '1.25rem', screens: { '2xl': '1200px' } },
    extend: {
      colors: palette,
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
}
