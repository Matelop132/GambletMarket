/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#801E00',
          hover: '#6a1900',
        },
        surface: '#F2F2F2',
        card: '#FFFFFF',
        dark: {
          DEFAULT: '#1B1F2E',
          lighter: '#252A3A',
        },
        yes: {
          DEFAULT: '#2db36b',
          bg: '#e5f7ee',
        },
        no: {
          DEFAULT: '#e6505a',
          bg: '#fce8e9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
