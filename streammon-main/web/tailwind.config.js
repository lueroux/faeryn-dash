/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#f8f9fa',
          dark: '#0f1117',
        },
        panel: {
          DEFAULT: '#ffffff',
          dark: '#1a1d27',
        },
        border: {
          DEFAULT: '#e2e5ea',
          dark: '#2a2d3a',
        },
        accent: {
          DEFAULT: '#ff16a5',
          dim: '#d6008a',
          glow: 'rgba(255, 22, 165, 0.15)',
        },
        warn: {
          DEFAULT: '#ffab00',
          dim: '#ff8f00',
        },
        emby: {
          DEFAULT: '#4caf50',
          dim: '#388e3c',
        },
        jellyfin: {
          DEFAULT: '#aa5cc3',
          dim: '#7c3aad',
        },
        muted: {
          DEFAULT: '#6b7280',
          dark: '#8b95a5',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
