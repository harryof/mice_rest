/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pastel: {
          mint: '#A7F3D0',
          lavender: '#DDD6FE',
          coral: '#FED7CC',
          cream: '#FEF3C7',
          blue: '#BFDBFE',
          pink: '#FBCFE8',
          sage: '#D1FAE5',
        },
        primary: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        }
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.1)',
        'soft-lg': '0 10px 40px rgba(0, 0, 0, 0.15)',
        'pastel': '0 8px 32px rgba(167, 243, 208, 0.3)',
      }
    },
  },
  plugins: [],
};