
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07090d',
        'ink-2': '#0d1119',
        gold: {
          1: '#f4d488',
          2: '#c9a24b',
          3: '#7a5a1f',
        },
        cream: '#f4f1ea',
        forest: '#1f3327',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};