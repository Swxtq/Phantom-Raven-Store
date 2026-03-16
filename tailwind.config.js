module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          50: 'rgba(20, 20, 30, 0.7)',
          100: 'rgba(30, 30, 45, 0.8)',
          200: 'rgba(40, 40, 60, 0.9)',
        },
        accent: {
          primary: '#6366f1',
          secondary: '#8b5cf6'
        }
      },
      backdropBlur: {
        xs: '2px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px'
      },
      boxShadow: {
        'glassmorphic': '0 4px 6px rgba(0, 0, 0, 0.1), 0 10px 15px rgba(0, 0, 0, 0.1)',
        'intense': '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
      },
      animation: {
        'background-shine': 'background-shine 2s linear infinite',
        'float': 'float 3s ease-in-out infinite'
      },
      keyframes: {
        'background-shine': {
          '0%': { 'background-position': '0 0' },
          '100%': { 'background-position': '-200% 0' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwind-scrollbar-hide')
  ],
}