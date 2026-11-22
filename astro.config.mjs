// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://markamd.vercel.app",
  trailingSlash: "never",
  integrations: [sitemap(), icon({ iconDir: "src/components/icons" })],
  vite: {
    plugins: [tailwindcss()],
  },
});
