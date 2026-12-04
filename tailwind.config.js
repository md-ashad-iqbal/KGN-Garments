/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        cream: {
          DEFAULT: '#F3EBDD',
          surface: '#F8F4EC',
          card: '#FAF7F1',
          border: '#E4DACA',
          muted: '#777168',
          ink: '#292722',
          action: '#40362E',
        },
        navy: {
          900: '#292722',
          800: '#40362E',
          700: '#54483E',
        },
        denim: {
          950: '#292722',
          900: '#40362E',
          700: '#5C544B',
          500: '#777168',
          100: '#EBE1D0',
          50: '#F3EBDD',
        },
        brass: {
          600: '#6F5B43',
          500: '#8A7052',
          400: '#A68B6B',
          300: '#C5B39B',
          100: '#EBE1D0',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(41, 39, 34, 0.05), 0 6px 16px rgba(41, 39, 34, 0.04)',
        lift: '0 10px 24px rgba(41, 39, 34, 0.08)',
      },
    },
  },
  plugins: [],
};
