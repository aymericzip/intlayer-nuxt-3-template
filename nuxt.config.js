import { defineNuxtConfig } from "nuxt/config";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  modules: ["nuxt-intlayer"],
  // Pages of the other locales, which `nuxt generate` finds no link to
  nitro: {
    prerender: { routes: ["/fr", "/es", "/fr/home", "/es/home"] },
  },
});
