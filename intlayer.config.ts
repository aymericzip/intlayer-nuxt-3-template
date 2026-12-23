import { Locales, type IntlayerConfig } from "intlayer";

/** @type {import('intlayer').IntlayerConfig} */

const config: IntlayerConfig = {
  internationalization: {
    locales: [Locales.ENGLISH, Locales.FRENCH, Locales.SPANISH],
    defaultLocale: Locales.ENGLISH,
  },
  auth: {
    applicationURL: "http://localhost:3000",
    clientId: process.env.INTLAYER_CLIENT_ID,
    clientSecret: process.env.INTLAYER_CLIENT_SECRET,
  },
  editor: {
    enabled: true,
    url: "http://localhost:8000",
  },
  studio: {
    url: "http://localhost:3000",
    backendURL: "http://localhost:3100",
  },
  build: {
    optimize: false,
  },
};

export default config;
