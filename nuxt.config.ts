// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/hints', '@nuxt/image', '@vueuse/nuxt'],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  fonts: {
    families: [
      { name: 'Geist Mono', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'Manrope', provider: 'google', weights: [400, 500, 600, 700] },
    ]
  },
  css: ['./app/assets/css/main.css'],
})