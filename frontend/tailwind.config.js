/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        aurora: {
          // Clear, calm gallery surfaces (easy on the eyes)
          dark: '#f8f9fc',
          darker: '#eff2f8',
          card: '#ffffff',
          cardHover: '#f3f5fa',
          border: '#e1e6f0',

          // Brand identity anchored on official O-Face logo, calmed for editorial comfort
          navy: '#121943',
          navyHover: '#1d2861',
          crimson: '#a62b3e',
          crimsonLight: '#be3b50',
          crimsonDeep: '#872031',
          crimsonSoft: '#f9ecee',

          // Harmonized semantic tokens
          gold: '#121943',
          goldLight: '#1d2861',
          terracotta: '#a62b3e',
          sand: '#3e4863',
          sandLight: '#121943',
          muted: '#6b7694'
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Playfair Display', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "radial-gradient(ellipse at top, rgba(18, 25, 67, 0.05), transparent 70%), radial-gradient(ellipse at bottom, rgba(166, 43, 62, 0.04), transparent 70%)"
      }
    },
  },
  plugins: [],
}
