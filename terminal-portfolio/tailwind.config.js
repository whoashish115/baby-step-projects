/** @type {import('tailwindcss').Config} */

const colors = require('tailwindcss/colors')

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        'th-white': colors.white,
        'th-primary': 'var(--th-primary)',
        'th-secondary': 'var(--th-secondary)',
        'th-background-paper': 'var(--th-background-paper)',
        'th-text-primary': 'var(--th-text-primary)',
        'th-text-secondary': 'var(--th-text-secondary)',
      },
      boxShadow: {
        normal: "0px 0px 40px -8px rgba(0,0,0,0.15)",
      },
    },
  },
  plugins: [],
};