import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Ultra-refined palette
        brand: {
          charcoal: '#1A1A1A',
          charcoalLight: '#2D2D2D',
          ivory: '#FAF9F6',
          ivoryDark: '#F2EFE9',
          taupe: '#9C958A',
          taupeLight: '#D1CCC5',
          gold: '#C5A880', // Much softer, champagne gold
        },
        surface: {
          DEFAULT: '#FAF9F6',
          dark: '#1A1A1A',
          accent: '#F2EFE9',
        }
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        brand: ['"Editorial Today"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      fontSize: {
        'display-huge': ['clamp(4rem, 10vw, 8rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(3rem, 6vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1' }],
        'body-lg': ['1.125rem', { lineHeight: '1.8', letterSpacing: '0.01em' }],
        'body-base': ['1rem', { lineHeight: '1.7', letterSpacing: '0.01em' }],
        'label': ['0.75rem', { lineHeight: '1', letterSpacing: '0.15em' }],
      },
      spacing: {
        'container-max': '1600px', // Wider max container for editorial feel
        'margin-desktop': '5vw',
        'margin-mobile': '1.5rem',
        'section': '12rem',
        'section-mobile': '6rem',
      },
      transitionTimingFunction: {
        'slow-ease': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
      transitionDuration: {
        '800': '800ms',
        '1200': '1200ms',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.5' },
          '70%': { transform: 'scale(1.7)', opacity: '0' },
          '100%': { transform: 'scale(0.9)', opacity: '0' },
        },
        'float-hint': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
        'shimmer': {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'float-hint': 'float-hint 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

// Force Vite HMR reload
export default config;
