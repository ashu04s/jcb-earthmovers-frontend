/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        asphalt: {
          950: '#070A10',
          900: '#0D121D',
          800: '#151D2E',
          700: '#1E293B',
        },
        jcb: {
          400: '#FACC15',
          500: '#F59E0B',
          600: '#D97706',
        },
      },
      backgroundImage: {
        'blueprint-grid':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '44px 44px',
      },
    },
  },
  plugins: [],
};
