/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: {
          DEFAULT: '#8b5cf6', // violet-500
          hover: '#7c3aed',   // violet-600
        },
      },
      boxShadow: {
        'neon':      '0 0 20px rgba(139,92,246,0.45), 0 0 45px rgba(139,92,246,0.18)',
        'neon-sm':   '0 0 10px rgba(139,92,246,0.4)',
        'neon-cyan': '0 0 20px rgba(34,211,238,0.4)',
        'neon-pink': '0 0 20px rgba(232,121,249,0.4)',
        'card':      '0 0 20px rgba(139,92,246,0.06), inset 0 1px 0 rgba(255,255,255,0.04)',
        'card-hover':'0 0 35px rgba(139,92,246,0.16), inset 0 1px 0 rgba(255,255,255,0.07)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'float':   'float 6s ease-in-out infinite',
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        pulseNeon: {
          '0%':   { boxShadow: '0 0 8px rgba(139,92,246,0.3)' },
          '100%': { boxShadow: '0 0 25px rgba(139,92,246,0.8), 0 0 50px rgba(139,92,246,0.3)' },
        },
      },
    },
  },
  plugins: [],
}

