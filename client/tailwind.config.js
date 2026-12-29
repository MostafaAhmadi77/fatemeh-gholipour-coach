// Design tokens. ONE dark charcoal theme everywhere; the hex values live in
// src/theme/palette.js (edit colors there, not here).
import { palette as p } from './src/theme/palette.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        white: p.text, // near-white text everywhere (text-white, ring-white/30 …)
        ink: { DEFAULT: p.ink, deep: p.inkDeep }, // page backgrounds
        surface: { DEFAULT: p.surface, card: p.card, raised: p.raised }, // cards & panels
        // subtle borders: rgba(233,244,247,.08); `border-line/50` scales that alpha
        line: { DEFAULT: 'rgb(244 241 234 / calc(<alpha-value> * 0.08))', strong: p.lineStrong },
        soft: p.soft, // secondary text
        mute: p.mute, // muted text
        sage: { DEFAULT: p.sage, dark: p.sageDark, soft: p.sageSoft }, // primary accent
        emerald: { DEFAULT: p.emerald, deep: p.emeraldDeep }, // secondary green
        danger: p.danger,
        warn: p.warn,
        hot: p.hot,
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'], // Latin editorial accents
      },
      boxShadow: {
        glow: '0 12px 30px rgba(242,125,22,.22)',
        deep: '0 18px 40px rgba(0,0,0,.45)',
        soft: '0 20px 50px -20px rgba(0,0,0,.55)',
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
