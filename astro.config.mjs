// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Astro uses Vite under the hood. This registers Tailwind's Vite plugin so
  // utility classes in .astro files are turned into CSS during dev/build.
  vite: {
    plugins: [tailwindcss()],
  },
});
