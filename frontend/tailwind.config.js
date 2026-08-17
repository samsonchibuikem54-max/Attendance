/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        poly: {
          navy: '#061938',       // Deep navy sidebar matching screenshot
          navyLight: '#0E2854',  // Active item navy highlight
          blue: '#1657D9',       // Deep royal blue accent / primary buttons
          blueHover: '#1045B2',
          cardBlue: '#EBF3FE',   // Stat card total students light blue
          cardGreen: '#EAF8F1',  // Stat card present light green
          cardRed: '#FDECEC',    // Stat card absent light red
          cardPurple: '#F3ECFC', // Stat card rate light purple
          textDark: '#0B1A30',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
