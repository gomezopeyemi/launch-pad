/** @type {import('tailwindcss').Config} */
module.exports = {
  // Enable dark mode via class (next-themes injects .dark on <html>)
  darkMode: 'class',

  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './templates/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  theme: {
    extend: {
      // Custom font family — swap these in your CSS imports
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },

      // LaunchPad color presets
      colors: {
        // Startup Blue (default)
        brand: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Hacker Green preset
        hacker: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
        // Sunset Orange preset
        sunset: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
      },

      // Generous spacing scale (Apple-like breathing room)
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },

      // Smooth border radii
      borderRadius: {
        '4xl': '2rem',
      },

      // Subtle animations
      keyframes: {
        'fade-in-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in':    'fade-in 0.4s ease-out forwards',
        shimmer:      'shimmer 1.5s infinite',
      },
    },
  },

  plugins: [],
};
