/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New Design System Colors
        'mm-background': '#FAFAFA', // or 'rgb(248 250 252)' which is slate-50
        'mm-text': '#0d151b',
        'mm-input-bg': '#e7edf3',
        'mm-placeholder': '#4c749a',
        'mm-dot-inactive': '#cfdce7',
        'mm-dot-active': '#429bef',
        'mm-button-primary': '#429bef',
        'mm-button-secondary': '#e7edf3',
        'mm-border': '#cedce8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Keep the Inter font
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'), // The design uses this for better default styles
  ],
}