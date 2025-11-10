import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          200: '#d1d8c7',
          300: '#b4bfa3',
          400: '#9ca986',
          500: '#7d8d65',
          600: '#62704f',
          700: '#4d5840',
          800: '#404836',
          900: '#373d2f',
        },
        secondary: {
          50: '#fdfcfa',
          100: '#f5f1e8',
          200: '#ebe3d2',
          300: '#dfd1b3',
          400: '#d0ba91',
          500: '#c3a675',
          600: '#b79368',
          700: '#997958',
          800: '#7c634c',
          900: '#65513f',
        },
        accent: {
          50: '#fdf6f3',
          100: '#fae9e2',
          200: '#f5d2c4',
          300: '#e6b8a2',
          400: '#d9987a',
          500: '#c97d5b',
          600: '#b86549',
          700: '#99523d',
          800: '#7f4636',
          900: '#6a3d31',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
