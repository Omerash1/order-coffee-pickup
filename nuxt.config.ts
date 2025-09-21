export default defineNuxtConfig({
  devtools: { enabled: true },
  
  modules: ['@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],
  
  typescript: {
    strict: true,
    typeCheck: true
  },

  runtimeConfig: {
    databaseUrl: process.env.DATABASE_URL,
    public: {
      apiBase: '/api'
    }
  },

  nitro: {
    experimental: {
      wasm: true
    }
  },

  hooks: {
    'build:before': () => {
      console.log('Building Order Pickup Application...')
    }
  }
})