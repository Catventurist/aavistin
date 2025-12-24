export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxt/eslint',
    '@nuxt/content',
    'nuxt-studio'
  ],

  devtools: {
    enabled: false
  },

  css: ['~/assets/css/main.css'],

  content: {
    experimental: {
      nativeSqlite: true
    }
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2025-12-24',

  nitro: {
    devProxy: {
      '/sw.js': { target: '/sw.js' }
    }
  },

  telemetry: false,

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  studio: {
    i18n: {
      defaultLocale: 'fi'
    },
    route: '/catmin',
    repository: {
      provider: 'github',
      owner: 'catventurist',
      repo: 'aavistus',
      branch: 'cat'
    }
  }
})
