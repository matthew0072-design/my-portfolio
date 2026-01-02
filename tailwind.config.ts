import type { Config } from 'tailwindcss'

export default <Config>{
  content: [
    './app.vue',
    './app/**/*.{vue,js,ts}',
    './pages/**/*.vue',
    './components/**/*.vue',
    './layouts/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
  ],
  theme: {
    darkMode: 'class',
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      colors: {
        primary: '#E44F2E',
        secondary: '#9F9F9F',
      },
    },
  },
  plugins: [],
}
