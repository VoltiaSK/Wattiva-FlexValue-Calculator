/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          purple: '#5826F8',
        },
        secondary: {
          dark: '#1E123B',
          light: '#A086F9',
        },
        text: {
          white: '#FFFFFF',
          light: '#F2F2F2',
          dark: '#333333',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
