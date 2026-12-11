import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ['@nuxtjs/color-mode'],
   colorMode: {
    classSuffix: '',       
    preference: 'system',
    fallback: 'dark',    
    storageKey: 'porto-theme',
  },

  routeRules: {
    '/tentang': { redirect: '/#tentang' },
    '/kontak': { redirect: '/#kontak' },
    '/proyek': { redirect: '/#proyek' },
    '/proyek/**': { redirect: 'https://blog-fikkkr.vercel.app' },
  },
  compatibilityDate: "2026-11-30",
  css: ["@/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  app:{
    head: {
      htmlAttrs: { lang: 'id'},
      title: 'portofolio-fikkkr',
      meta: [
        {name: 'viewport', content: 'width=device-width, initial-scale=1'},
        {name: 'description', content: 'Student developer — TypeScript & PHP. Build, break, understand, rebuild.'},
      ],
    },
  },
});