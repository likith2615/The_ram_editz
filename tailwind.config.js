/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#080808',
        card: '#111111',
        gold: {
          DEFAULT: '#C9A84C',
          amber: '#E8B84B',
          glow: 'rgba(201, 168, 76, 0.25)',
        },
        offwhite: '#F0EDE6',
        muted: '#888580',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        sub: ['"Barlow Condensed"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 30px rgba(201, 168, 76, 0.2)',
        'gold-glow': '0 0 40px rgba(201, 168, 76, 0.35)',
      }
    },
  },
  plugins: [],
}
