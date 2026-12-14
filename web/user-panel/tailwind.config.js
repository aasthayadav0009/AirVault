/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
    '../shared-ui/src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0284c7',
        'primary-hover': '#0369a1',
        page: '#f0f9ff',
        card: '#ffffff',
        overlay: 'rgb(0 0 0 / 0.4)',
        heading: '#1f2937',
        label: '#374151',
        muted: '#6b7280',
        'on-primary': '#ffffff',
        border: '#d1d5db',
        danger: '#ef4444',
      },
    },
  },
  plugins: [],
}