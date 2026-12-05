/** @type {import('tailwindcss').Config} */
// PROVISIONAL palette - replace with the client's Realtime Colors palette.
// Every component must use these tokens only (no random colors).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1200px' } },
    extend: {
      colors: {
        text: '#0F0E0C',
        background: '#F4F1EA',
        primary: '#FF4D1C',
        secondary: '#E3DED2',
        accent: '#1B3A2F',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
}
