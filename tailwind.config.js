/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#05060d',
          900: '#080a16',
          800: '#0c1022',
          700: '#121833',
          600: '#1a2244',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(167,139,250,0.25), 0 20px 60px -20px rgba(139,92,246,0.45)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(2%, 3%, 0) scale(1.05)' },
        },
      },
      animation: {
        drift: 'drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
