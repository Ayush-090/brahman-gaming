/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDark: '#0A0A0A',
        cardDark: '#121218',
        cardHover: '#1A1A24',
        cardBorder: '#232332',
        primaryCyan: '#00E5FF',
        secondaryPurple: '#7C3AED',
        successGreen: '#22C55E',
        warningAmber: '#F59E0B',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 229, 255, 0.35)',
        'glow-purple': '0 0 20px rgba(124, 58, 237, 0.35)',
        'glow-green': '0 0 15px rgba(34, 197, 94, 0.35)',
      },
    },
  },
  plugins: [],
}
