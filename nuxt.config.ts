// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxtjs/tailwindcss', '@nuxt/fonts', '@nuxt/image', '@nuxtjs/color-mode'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: '',
    classPrefix: '',
    storage: 'localStorage',
    storageKey: 'portfolio-color-mode',
    globalName: '__NUXT_COLOR_MODE__',
  },

  nitro: {
    preset: 'vercel'
  },

  tailwindcss: {
    // Options
    // cssPath: '~/assets/styles/main.css', // Custom CSS path
    configPath: '~/tailwind.config', // Custom config path
    exposeConfig: true, // Expose config to app
    viewer: true, // Enable viewer in dev mode
  }
})
