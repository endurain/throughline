// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

const tokens = fileURLToPath(new URL('./src/styles/_tokens.scss', import.meta.url));

export default defineConfig({
  // Production domain (canonical URLs) and base path. The GitHub Pages
  // workflow sets these for endurain.github.io/throughline until the domain
  // points at the site.
  site: process.env.SITE_URL || 'https://getcomperio.com',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Every SCSS block (component <style lang="scss"> and global.scss)
          // gets the palette, type and spacing tokens automatically.
          additionalData: `@use "${tokens}" as *;\n`,
        },
      },
    },
  },
});
