import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

export default defineConfig({
  site: "https://aszxqaz.github.io",
  base: "/fm-insure-landing-page",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],
});