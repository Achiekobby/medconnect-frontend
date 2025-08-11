
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      xs: "320px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
    },
    extend: {
      colors: {
        ghana: {
          red: '#CE1126',
          yellow: '#FCD116',
          green: '#006B3F',
        },
        medconnect: {
          primary: '#16a34a',
          secondary: '#15803d',
          accent: '#22c55e',
          light: '#bbf7d0',
          dark: '#14532d',
        }
      },
      keyframes: {
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pulse-gentle': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.8' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        }
      },
      animation: {
        'spin-slow': 'spin-slow 20s linear infinite',
        'pulse-gentle': 'pulse-gentle 3s ease-in-out infinite',
        'slide-in-right': 'slide-in-right 0.5s ease-out',
        'slide-in-left': 'slide-in-left 0.5s ease-out',
      },
      fontFamily: {
        'onest': ['Onest', 'sans-serif'],
      },
      boxShadow: {
        'ghana': '0 4px 20px rgba(0, 107, 63, 0.15)',
        'medconnect': '0 4px 20px rgba(22, 163, 74, 0.15)',
      }
    },
  },
  plugins: [
  ],

};
