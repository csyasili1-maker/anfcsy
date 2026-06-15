import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FFFFFF',
          surface: '#FDFBF7',
          surfaceWarm: '#F9F4EC',
          surfaceDark: '#F5EFE6',
          primary: '#C25A3C',
          primaryDark: '#A3482E',
          primaryLight: '#FDF2ED',
          gold: '#C4A35A',
          goldDark: '#A88A42',
          goldLight: '#FBF6EA',
          text: '#1A1A1A',
          textSecondary: '#4A4A4A',
          textMuted: '#8A8A8A',
          textLight: '#A8A8A8',
          border: '#EBE5DD',
          borderDark: '#D5CEC4',
          cream: '#FDFBF7',
          rose: '#C25A3C',
          roseLight: '#FDF2ED',
          orange: '#D4874A',
          orangeLight: '#FDF5EE',
          amber: '#C4A35A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-lg': ['3.5rem', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-md': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-sm': ['2rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
} satisfies Config;