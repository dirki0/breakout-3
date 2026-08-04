// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/content',
    '@nuxt/ui',
    '@vueuse/nuxt',
    'motion-v/nuxt',
    'v-gsap-nuxt',
    'nuxt-svgo',
    'gsap-nuxt-module',
    '@nuxt/image'
  ],
  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css', '~/assets/css/variation_young.css', '~/assets/css/var_fun.css'],

  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },

  mdc: {
    highlight: {
      noApiRoute: false
    }
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    prerender: {
      routes: [
        '/'
      ]
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },
  gsap: {
    plugins: ['ScrollTrigger', 'ScrollSmoother', 'InertiaPlugin']
  }
})
