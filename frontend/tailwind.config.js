/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F7A6B',
        'primary-light': '#14A085',
        'primary-dark': '#0A5A4F',
        saffron: '#FF9933',
        accent: '#E8F5F1',
        surface: '#FAFCFB',
        border: '#E1EBE7',
        muted: '#5C7570',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};