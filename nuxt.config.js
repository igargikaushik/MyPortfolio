export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  css: ['lenis/dist/lenis.css', '~/assets/css/main.css'],
  app: { head: {
    htmlAttrs: { lang: 'en' },
    meta: [{ name: 'theme-color', content: '#0a0a0a' }],
    link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap' }]
  } }
})
