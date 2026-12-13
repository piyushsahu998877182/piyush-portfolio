/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        aero: {
          canvas: '#f5f7ff',
          mist: '#eef2ff',
          ink: '#0f172a',
          slate: '#1e293b',
          lavender: '#a78bfa',
          lavenderLight: '#ddd6fe',
          lavenderSoft: '#c4b5fd',
          cyan: '#22d3ee',
          sky: '#38bdf8',
          cyanLight: '#67e8f9',
        },
      },
      boxShadow: {
        glass:
          '0 14px 38px -12px rgba(79, 70, 229, 0.14), 0 6px 18px -6px rgba(34, 211, 238, 0.14), inset 0 1px 0 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 0 rgba(167, 139, 250, 0.28)',
        'glass-hover':
          '0 22px 54px -14px rgba(109, 40, 217, 0.2), 0 10px 28px -6px rgba(34, 211, 238, 0.24), inset 0 1px 0 0 rgba(255, 255, 255, 0.96), inset 0 -1px 0 0 rgba(34, 211, 238, 0.35)',
        orb: '0 22px 48px -12px rgba(56, 189, 248, 0.36), inset 0 5px 14px rgba(255, 255, 255, 0.9), inset 0 -4px 10px rgba(167, 139, 250, 0.35)',
      },
      animation: {
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'float-slower': 'floatSlower 14s ease-in-out infinite',
        shimmer: 'shimmerSweep 4.8s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(0, -18px, 0) scale(1.03)' },
        },
        floatSlower: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(14px, 16px, 0) rotate(3deg)' },
        },
        shimmerSweep: {
          '0%': { transform: 'translateX(-140%) skewX(-20deg)' },
          '55%, 100%': { transform: 'translateX(240%) skewX(-20deg)' },
        },
      },
    },
  },
  plugins: [],
};
