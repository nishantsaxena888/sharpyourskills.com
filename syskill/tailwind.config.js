/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        gemBg: '#050814',
        gemBgSoft: '#0b1220',
        gemBlue: '#2563eb',
        gemBlueSoft: '#dbeafe',
        gemBorder: '#e4e8f5',
        gemCard: '#f8fafc',
      },
    },
  },
  plugins: [],
};
