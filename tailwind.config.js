/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#c9a962',
          light: '#e8d5a3',
          dark: '#9a7b3c',
        },
        surface: {
          DEFAULT: '#0a0a0b',
          card: '#141416',
          elevated: '#1c1c1f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
