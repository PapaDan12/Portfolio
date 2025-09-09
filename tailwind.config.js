// tailwind.config.js
/** @type {import('tailwindcss').Config} */

export default {
  darkMode: 'class', // make dark mode toggle work
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
