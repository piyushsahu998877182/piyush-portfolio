/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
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
          '0 12px 40px -12px rgba(79, 70, 229, 0.14), 0 4px 16px -4px rgba(34, 211, 238, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.92)',
        'glass-hover':
          '0 20px 50px -12px rgba(139, 92, 246, 0.22), 0 8px 24px -6px rgba(34, 211, 238, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.98)',
        orb: '0 20px 45px -10px rgba(56, 189, 248, 0.35), inset 0 4px 12px rgba(255, 255, 255, 0.85)',
      },
      animation: {
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'float-slower': 'floatSlower 13s ease-in-out infinite',
        shimmer: 'shimmerSweep 5s ease-in-out infinite',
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
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '50%, 100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
      },
    },
  },
  plugins: [],
};
