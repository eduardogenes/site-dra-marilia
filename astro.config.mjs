// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build
export default defineConfig({
  server: {
    allowedHosts: true,
  },
  site: 'https://dramariliafacanha.com.br',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    // sharp is bundled; portraits are large PNGs that benefit from optimization.
    responsiveStyles: true,
  },
});
