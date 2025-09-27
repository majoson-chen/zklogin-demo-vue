// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['@nuxt/eslint', '@vueuse/nuxt'],
    css: ['~/assets/css/main.css'],
    vite: {
        plugins: [tailwindcss()],
    },
    ssr: false,
    eslint: {
        config: {
            standalone: false,
        },
    },
})
