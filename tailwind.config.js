/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-accent': '#3b82f6',
        'brand-success': '#10b981',
        'dark-bg': '#111827',
        'dark-surface': '#1f2937',
        primary: {
          DEFAULT: '#3b82f6',
          hover: '#2563eb',
        },
        background: '#f7f9fc',
        surface: '#ffffff',
        border: '#e2e8f0',
        muted: '#64748b',
        main: '#0f172a',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05)',
      }
    },
  },
  plugins: [],
}
