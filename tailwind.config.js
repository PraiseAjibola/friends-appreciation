/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F3E9D3',
        paperDeep: '#E9DCBE',
        card: '#FDFBF3',
        ink: '#3E2A1E',
        inkSoft: '#6B4F3B',
        terracotta: '#C1694F',
        sage: '#7C8A5C',
        mustard: '#D9A441',
        twine: '#A8895F',
        plum: '#8B3FBF',
      },
      fontFamily: {
        caveat: ['Caveat', 'cursive'],
        kalam: ['Kalam', 'cursive'],
        slab: ['"Zilla Slab"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
