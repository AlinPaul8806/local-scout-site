// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The site's public address. Used for the sitemap, robots.txt, canonical
  // links and link previews. When the site gets its own domain, change it here.
  site: 'https://ambitious-water-0b912990f.6.azurestaticapps.net',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});
