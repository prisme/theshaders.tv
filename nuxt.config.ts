import { fileURLToPath } from "node:url";

const SITE = "https://www.theshaders.fr";
const TITLE = "The Shaders";
const DESCRIPTION = "Immersive Music Visualization, Live Visual Performance, Digital Art";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-31",
  devtools: { enabled: false },
  modules: ["@nuxtjs/i18n"],
  css: ["~/assets/css/main.css"],
  alias: {
    "~content": fileURLToPath(new URL("./content", import.meta.url)),
  },
  app: {
    head: {
      title: TITLE,
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: DESCRIPTION },
        { name: "author", content: TITLE },
        { name: "theme-color", content: "#000" },
        { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
        { property: "og:site_name", content: TITLE },
        { property: "og:type", content: "website" },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:image", content: `${SITE}/images/fb_img.jpg` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: "@theshaders" },
        { name: "twitter:creator", content: "@theshaders" },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css?family=Exo+2|Libre+Franklin" },
      ],
    },
  },
  i18n: {
    baseUrl: SITE,
    defaultLocale: "en",
    strategy: "prefix_except_default",
    langDir: "locales",
    detectBrowserLanguage: false,
    locales: [
      { code: "en", language: "en-US", name: "EN", file: "en.json" },
      { code: "fr", language: "fr-FR", name: "FR", file: "fr.json" },
    ],
  },
  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },
});
