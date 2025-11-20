// src/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'MaruBuri',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Roboto',
          '"Helvetica Neue"',
          '"Segoe UI"',
          '"Apple SD Gothic Neo"',
          '"Noto Sans KR"',
          'sans-serif',
        ],
        maruburi: ['MaruBuri', 'sans-serif'],
      },
      fontWeight: {
        extralight: '200',
        light: '300',
        normal: '400',
        semibold: '600',
        bold: '700',
      },
      colors: {
        // 웨딩홀 테마 색상 매핑
        theme: {
          bg: 'var(--bg)',
          text: 'var(--text)',
          muted: 'var(--muted)',
          card: 'var(--card)',
          border: 'var(--border)',
          accent: 'var(--accent)',
          'accent-contrast': 'var(--accent-contrast)',
        },
        // 각 테마별 직접 색상 매핑
        bright: {
          50: '#fefdfb',
          100: '#fbf7ef',
          200: '#f4e7d1',
          300: '#e8d0a0',
          400: '#d7a21f',
          500: '#b8851a',
          600: '#946a15',
          700: '#705010',
          800: '#4c350b',
          900: '#281a05',
          950: '#140d03',
        },
        dark: {
          50: '#f4f3ff',
          100: '#ebe9fe',
          200: '#d9d6fe',
          300: '#bfb8fc',
          400: '#a192f8',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        outdoor: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
      },
    },
  },
  plugins: [],
};
