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
/*
step for install tailwind css 3 
1.npm uninstall tailwindcss @tailwindcss/vite
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
2.2 file banegi postcss.config.js and tailwindcss.config.js
 */