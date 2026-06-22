// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['vuetify-nuxt-module', '@pinia/nuxt', '@sidebase/nuxt-auth'],
  css: ['@mdi/font/css/materialdesignicons.css', '~/assets/css/main.css'],
  auth: {
    isEnabled: true,
    origin: process.env.APP_ORIGIN,
    originEnvKey: 'AUTH_BASE_URL',
    baseURL: '/api/auth',
    provider: {
      type: 'authjs'
    },
    enableGlobalAppMiddleware: false
  },
  runtimeConfig: {
    authSecret: process.env.AUTH_SECRET,
    public: {
      gymApiBaseUrl: process.env.NUXT_PUBLIC_GYM_API_BASE_URL || 'http://localhost:3000'
    }
  },
  build: {
    transpile: ['vuetify']
  },
  vite: {
    define: {
      'process.env.DEBUG': false
    },
    ssr: {
      noExternal: ['vuetify']
    }
  },
  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'gymDark',
        themes: {
          gymDark: {
            dark: true,
            colors: {
              primary: '#FF6B00',
              secondary: '#1E1E1E',
              background: '#0A0A0A',
              surface: '#111111'
            }
          }
        }
      }
    }
  }
})
