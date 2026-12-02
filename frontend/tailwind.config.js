/** @type {import('tailwindcss').Config} */
// Veradia brand tokens — source: "Identidad Final Veradia" (approved brand book).
// Primary violet #BC22EF (symbol / actions) + deep navy #1E1E47 (wordmark / text / surfaces).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'v-primary': '#BC22EF',
        'v-primary-deep': '#9A14C7',
        'v-primary-soft': '#F4E4FD',
        'v-navy': '#1E1E47',
        'v-navy-light': '#2B2B5E',
        'v-white': '#FFFFFF',
        'v-surface': '#ECEFF6',
        'v-border': '#DCDFEB',
      },
      fontFamily: {
        // Brand typeface is Tenon (Adobe Fonts). Manrope is the free stand-in
        // until the Adobe Fonts kit is wired in index.html.
        sans: ['Tenon', 'Manrope', 'system-ui', 'sans-serif'],
        accent: ['Tenon', 'Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
