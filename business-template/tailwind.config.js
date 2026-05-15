/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Jost', 'sans-serif'],
      },
      colors: {
        maroon:  { DEFAULT: '#7A2633', light: '#9B3D4A', dark: '#4E1520' },
        gold:    { DEFAULT: '#C9A050', light: '#DFB96A', dark: '#9E7A33' },
        cream:   { DEFAULT: '#FAF5EE', dark: '#F0E8DA' },
        warm:    { DEFAULT: '#1E0F0A', mid: '#4A2820', soft: '#7A5848' },
      },
      animation: {
        'fade-up':   'fadeUp 0.9s ease forwards',
        'fade-in':   'fadeIn 1s ease forwards',
        'line-grow': 'lineGrow 1.2s ease forwards',
      },
      keyframes: {
        fadeUp:   { '0%': { opacity: '0', transform: 'translateY(32px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:   { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        lineGrow: { '0%': { width: '0' }, '100%': { width: '3rem' } },
      },
    },
  },
  plugins: [],
}
