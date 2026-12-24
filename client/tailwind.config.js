// Design tokens (colors, font, shadows) copied from the original site. Change the brand look here.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141613', // page background
        surface: {
          DEFAULT: '#1B1E18',
          card: '#22261F',
          raised: '#2A2F26',
        },
        line: '#30362B', // borders
        mute: '#9AA08F', // secondary text
        soft: '#CFD3C6', // body text
        lime: {
          DEFAULT: '#C6F022', // brand accent
          dark: '#B2D91A',
        },
        danger: '#FF8A7A',
        warn: '#FFC94D',
        hot: '#FF5A2E', // highlighted muscles in 3D
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 10px 30px rgba(198,240,34,.18)',
        deep: '0 10px 30px rgba(0,0,0,.45)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          to: { opacity: 1, transform: 'none' },
        },
        blink: { '50%': { opacity: 0.25 } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(50%)' } },
      },
      animation: {
        rise: 'rise .35s ease-out both',
        blink: 'blink 1s infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
