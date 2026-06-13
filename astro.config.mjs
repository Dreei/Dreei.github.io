// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// User site (Dreei.github.io) served from root — NO `base` key (D-01).
// Adding a base path would 404 all assets on https://dreei.github.io/.
export default defineConfig({
  site: 'https://dreei.github.io',
  output: 'static',
});
