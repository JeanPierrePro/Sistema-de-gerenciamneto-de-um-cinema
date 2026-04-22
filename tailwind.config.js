/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cinema-red': '#e50914',
        'cinema-dark': '#141414',
      }
    },
  },
  plugins: [],
}