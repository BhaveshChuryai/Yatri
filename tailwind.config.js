/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#07070F', // Very dark background
        surface: '#141428', // Slightly lighter surface
        'border-dark': '#1c1c33', 
        crimson: {
          DEFAULT: '#ff3d00', 
          dark: '#d50000',
          light: '#ff6e40'
        },
        ember: {
          DEFAULT: '#ff6a00', // Deep Neon Orange
          light: '#ff8c42'
        },
        gold: {
          DEFAULT: '#FCD34D', // Slight gold tint for important values
          bright: '#FFD700',
          muted: '#AA8A2E'
        },
        jade: '#00e676',
        'yatri-text': '#E6EAF2', // Primary text
        'yatri-muted': '#A0AEC0', // Secondary text
      },
      fontFamily: {
        display: ['Rajdhani', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'gear-spin': 'gearSpin 20s linear infinite',
        'gear-spin-slow': 'gearSpin 40s linear infinite',
        shimmer: 'shimmer 1.5s ease-in-out infinite',
        drift: 'drift 15s ease-in-out infinite alternate',
        'float-up': 'floatUp 1s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'scanline-anim': 'scanline 10s linear infinite',
        'glitch': 'glitch 0.3s cubic-bezier(.25,.46,.45,.94) infinite',
      },
      keyframes: {
        gearSpin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        drift: {
          '0%': { translate: '0 0', scale: '1' },
          '100%': { translate: '40px 30px', scale: '1.1' },
        },
        floatUp: {
          '0%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(-60px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(255, 94, 0, 0.2)' },
          '50%': { boxShadow: '0 0 30px rgba(212, 175, 55, 0.4)' },
        },
        scanline: {
          '0%': { bottom: '105%' },
          '100%': { bottom: '-105px' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        }
      },
    },
  },
  plugins: [],
}
