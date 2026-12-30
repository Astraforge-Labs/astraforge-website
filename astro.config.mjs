import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
export default defineConfig({
  site: process.env.SITE_URL || "https://astraforge-labs.pages.dev",
  output: "static",
  trailingSlash: "always",
  integrations: [sitemap()],
  // The CSS compressor folds animation-timeline into the animation shorthand,
  // which browsers reject, and the scroll movement would be lost.
  vite: { build: { cssMinify: false } },
});
