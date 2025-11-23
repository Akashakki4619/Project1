/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'calendar-bg': '#f8f9fa',
        'calendar-border': '#e0e0e0',
        'today-bg': '#1a73e8',
        'today-text': '#ffffff',
        'event-default': '#4285f4',
      },
    },
  },
  plugins: [],
}

