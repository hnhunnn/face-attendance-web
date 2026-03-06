/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0e17',
          800: '#0f1623',
          700: '#151d2e',
          600: '#1a2439',
          500: '#232f47',
        },
        primary: {
          DEFAULT: '#00d4ff',
          dim: '#0099cc',
          glow: 'rgba(0, 212, 255, 0.3)',
        },
        accent: {
          red: '#ef4444',
          yellow: '#eab308',
          green: '#22c55e',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 212, 255, 0.15)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
      }
    },
  },
  plugins: [],
}
