/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      borderColor: {
        DEFAULT: 'var(--border)',
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        surface2: 'var(--surface-2)',
        border: 'var(--border)',
        ink: 'var(--text-primary)',
        muted: 'var(--text-secondary)',
        accent: 'var(--accent)',
        accentstrong: 'var(--accent-strong)',
        clay: 'var(--clay)',
        claystrong: 'var(--clay-strong)',
        success: 'var(--success)',

        cover: 'var(--cover-bg)',
        coversurface: 'var(--cover-surface)',
        coverborder: 'var(--cover-border)',
        covertext: 'var(--cover-text)',
        covermuted: 'var(--cover-text-secondary)',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Courier New"', 'monospace'],
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [],
};
