// Design tokens. Two moods share one palette:
//  • public site  = light "ivory" pages with espresso text and champagne-gold accents
//  • dashboards   = dark "espresso" surfaces (ink / surface / line) with the same gold
// Change the brand look here.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // dark (dashboards, footer, hero bands)
        ink: '#15100D',
        surface: { DEFAULT: '#1C1612', card: '#241D18', raised: '#2E2520' },
        line: '#3A2F28',
        mute: '#A8998A',
        soft: '#E3D8CC',
        // light (public site)
        ivory: '#F7F1E9',
        cream: '#EFE5D8',
        sand: '#E2D3C0',
        espresso: '#21180F',
        cocoa: '#5A4A3E',
        taupe: '#8C7A6B',
        blush: '#EBD3C8',
        rose: '#B97A6B',
        // accent
        gold: { DEFAULT: '#D6B985', dark: '#C4A36C', deep: '#9A7746', soft: '#EFE0C4' },
        danger: '#E8877A',
        warn: '#E9C46A',
        hot: '#E0796B', // highlighted muscles in 3D
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'], // Latin editorial accents
      },
      boxShadow: {
        glow: '0 12px 30px rgba(214,185,133,.22)',
        deep: '0 18px 40px rgba(0,0,0,.45)',
        soft: '0 20px 50px -20px rgba(33,24,15,.25)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          to: { opacity: 1, transform: 'none' },
        },
        blink: { '50%': { opacity: 0.25 } },
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(-12px,10px,0) scale(1.04)' },
        },
      },
      animation: {
        rise: 'rise .5s cubic-bezier(.2,.7,.2,1) both',
        blink: 'blink 1s infinite',
        drift: 'drift 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
