// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

const tokens = fileURLToPath(new URL('./src/styles/_tokens.scss', import.meta.url));

export default defineConfig({
  // Production domain (used for canonical URLs).
  site: 'https://getcomperio.com',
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
