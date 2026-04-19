/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0A0A',
          900: '#0A0A0A',
          800: '#1A1A1A',
          700: '#2A2A2A',
        },
        bone: {
          DEFAULT: '#FAFAF7',
          100: '#F5F5F0',
          200: '#EAEAE3',
        },
        flame: {
          DEFAULT: '#FF5A1F',
          50: '#FFF1EA',
          100: '#FFE0CF',
          400: '#FF7A47',
          500: '#FF5A1F',
          600: '#E84A12',
          700: '#C13D0E',
        },
      },
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        'card': '0 1px 0 0 rgba(0,0,0,0.04), 0 4px 24px -8px rgba(0,0,0,0.08)',
        'card-hover': '0 1px 0 0 rgba(0,0,0,0.06), 0 12px 32px -10px rgba(0,0,0,0.12)',
        'flame': '0 8px 24px -8px rgba(255,90,31,0.45)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
