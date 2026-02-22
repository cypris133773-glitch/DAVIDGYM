import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1',
        'primary-light': '#E0E7FF',
        'primary-dark': '#4F46E5',
        secondary: '#EC4899',
        'accent-orange': '#F97316',
        'accent-purple': '#A855F7',
        'text-primary': '#1F2937',
        'text-secondary': '#6B7280',
        'bg-light': '#FFFFFF',
        'bg-gray': '#F9FAFB',
        'bg-darker': '#F3F4F6',
        'bg-dark': '#111827',
        border: '#E5E7EB',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
      },
      spacing: {
        '4.5': '1.125rem',
        '13': '3.25rem',
        '15': '3.75rem',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'ios': '0 1px 3px rgba(0, 0, 0, 0.08)',
        'ios-md': '0 2px 8px rgba(0, 0, 0, 0.12)',
        'ios-lg': '0 10px 30px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
}
export default config
