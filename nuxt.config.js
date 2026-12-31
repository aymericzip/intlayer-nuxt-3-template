import { defineNuxtConfig } from "nuxt/config";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  modules: ["nuxt-intlayer"],
  // Pages of every locale: `nuxt generate` renders only the routes listed here
  nitro: {
    prerender: {
      routes: ["/", "/home", "/fr", "/es", "/fr/home", "/es/home"],
    },
  },
});
