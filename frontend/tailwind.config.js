/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['"Crimson Text"', 'serif'],
        'crimson': ['"Crimson Text"', 'serif'],
        'title': ['"Cormorant Garamond"', 'serif'],
        'mono': ['Iosevka', 'monospace'],
      },
    },
  },
  plugins: [],
}