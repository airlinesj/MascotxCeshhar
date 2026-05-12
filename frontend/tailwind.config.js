/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        safevoice: {
          // Vibrant yet professional color palette
          teal: {
            50: '#f0fdf9',
            100: '#ccfbf1',
            200: '#99f6e4',
            300: '#5eead4',
            400: '#2dd4bf',
            500: '#14b8a6',
            600: '#0d9488',
            700: '#0f766e',
            800: '#115e59',
            900: '#134e4a'
          },
          coral: {
            50: '#fef2f2',
            100: '#fee2e2',
            200: '#fecaca',
            300: '#fca5a5',
            400: '#f87171',
            500: '#ef4444',
            600: '#dc2626',
            700: '#b91c1c',
            800: '#991b1b',
            900: '#7f1d1d'
          },
          primary: '#14b8a6',   // Soft teal
          secondary: '#0f766e', // Deep teal
          accent: '#ef4444',    // Warm coral
          success: '#10b981',   // Green
          warning: '#f59e0b',   // Amber
          danger: '#ef4444',    // Red
          light: '#f0fdf9',
          dark: '#0f766e'
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'sans-serif']
      },
      keyframes: {
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        },
        'morphing-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.1)', opacity: '0.8' }
        },
        'wave': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'glow': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(20, 184, 166, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(20, 184, 166, 0.8)' }
        }
      },
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'morphing-pulse': 'morphing-pulse 2s ease-in-out infinite',
        'wave': 'wave 1.5s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite'
      },
      backdropFilter: {
        'none': 'none',
        'blur': 'blur(10px)'
      },
      backgroundColor: {
        'glass': 'rgba(255, 255, 255, 0.1)',
        'glass-dark': 'rgba(15, 118, 110, 0.1)'
      }
    }
  },
  plugins: []
};
