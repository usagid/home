// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts', '@nuxt/eslint', '@nuxt/icon', '@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.scss'],

  app: {
    buildAssetsDir: '_assets',
    head: {
      title: "usagid",
      charset: 'utf-16',
      viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
      meta: [
        { name: 'description', content: 'Trying to make stuff, I guess...' }
      ],
    }
  },
})