// @ts-check
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://qqgjyx.com",
  integrations: [icon(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});