/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#C8102E',
          darkred: '#8F0B21',
          gold: '#F7B32B',
          golddeep: '#E39A12',
          cream: '#FFF7EC',
          charcoal: '#171412',
          smoke: '#241F1C',
        },
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        card: '0 12px 32px -12px rgba(23, 20, 18, 0.18)',
        glow: '0 0 60px rgba(247, 179, 43, 0.25)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 22s linear infinite',
      },
    },
  },
  plugins: [],
};
