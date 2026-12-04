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
          DEFAULT: '#F7F3EB',
          surface: '#FCFAF6',
          border: '#E5DED2',
          muted: '#777168',
          ink: '#292722',
          action: '#39332D',
        },
        navy: {
          900: '#292722',
          800: '#39332D',
          700: '#4A433B',
        },
        denim: {
          950: '#292722',
          900: '#39332D',
          700: '#5C544B',
          500: '#777168',
          100: '#EFE9DD',
          50: '#F7F3EB',
        },
        brass: {
          600: '#6F5B43',
          500: '#8A7052',
          400: '#A68B6B',
          300: '#C5B39B',
          100: '#EFE9DD',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(41, 39, 34, 0.04), 0 4px 12px rgba(41, 39, 34, 0.05)',
        lift: '0 8px 20px rgba(41, 39, 34, 0.08)',
      },
    },
  },
  plugins: [],
};
