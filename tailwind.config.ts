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
    extend: {
      colors: {
        primary: '#E44F2E',
        secondary: '#9F9F9F',
      },
    },
  },
  plugins: [],
}
