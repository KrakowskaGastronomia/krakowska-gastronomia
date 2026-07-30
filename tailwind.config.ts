import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#0D0D0D',
        'cream': '#F5F0E8',
        'gold': '#C9A96E',
        'burgundy': '#6B1E2E',
        'warm-gray': '#8C8378',
        'gold-light': '#E8C98A',
        'gold-dark': '#A07840',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        dmsans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['6rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-md': ['4rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-sm': ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      spacing: {
        'section': '5rem',
        'section-sm': '3rem',
      },
      boxShadow: {
        'card': '0 4px 30px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 50px rgba(0,0,0,0.15)',
        'gold': '0 0 30px rgba(201,169,110,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        'gold-line': 'goldLine 1s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        goldLine: {
          from: { width: '0%' },
          to: { width: '100%' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
