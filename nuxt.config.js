import { defineNuxtConfig } from "nuxt/config";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  modules: ["@nuxtjs/i18n", "nuxt-intlayer"],
  i18n: {
    lazy: true,
    defaultLocale: "en",
    restructureDir: "",
    langDir: "locales",
    locales: [
      {
        code: "en",
        files: ["en/about.json", "en/home.json"],
      },
      {
        code: "fr",
        files: ["fr/about.json", "fr/home.json"],
      },
      {
        code: "es",
        files: ["es/about.json", "es/home.json"],
      },
    ],
  },
});
