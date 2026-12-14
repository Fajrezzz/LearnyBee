import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F0',
        honey: '#FFD75E',
        'honey-deep': '#F5B93B',
        purple: { DEFAULT: '#8B5CC7', dark: '#38235D', deep: '#2B1B47' },
        lavender: '#F0E5FF',
        'lavender-soft': '#F7F1FF',
        body: '#51465F',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(56, 35, 93, 0.08)',
        card: '0 12px 40px rgba(56, 35, 93, 0.10)',
        pill: '0 10px 25px rgba(139, 92, 199, 0.35)',
      },
      borderRadius: { card: '24px', big: '32px' },
      maxWidth: { site: '1200px' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        fadeUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pop: { from: { opacity: '0', transform: 'scale(.95)' }, to: { opacity: '1', transform: 'scale(1)' } },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        fadeUp: 'fadeUp .6s ease-out both',
        pop: 'pop .35s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
