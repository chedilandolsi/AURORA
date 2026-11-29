/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        aurora: {
          dark: '#0b102b',
          darker: '#070a1c',
          card: '#121943',
          cardHover: '#1a235a',
          border: '#25306b',
          navy: '#121943',
          crimson: '#cb203a',
          crimsonLight: '#e63954',
          crimsonDeep: '#9e162b',
          gold: '#cb203a',
          goldLight: '#e63954',
          terracotta: '#9e162b',
          sand: '#e6ebf5',
          sandLight: '#ffffff',
          muted: '#94a0c2'
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Playfair Display', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "radial-gradient(ellipse at top, rgba(203, 32, 58, 0.16), transparent 70%), radial-gradient(ellipse at bottom, rgba(18, 25, 67, 0.45), transparent 70%)"
      }
    },
  },
  plugins: [],
}
