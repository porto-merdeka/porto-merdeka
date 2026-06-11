/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#020617',
          900: '#07111f',
          800: '#0f1b2d',
        },
      },
      boxShadow: {
        glow: '0 0 32px rgba(20, 184, 166, 0.18)',
      },
    },
  },
  plugins: [],
};
