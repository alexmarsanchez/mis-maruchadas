// @ts-check
import { defineConfig } from 'astro/config';

// Si tu repositorio en GitHub se llama "mis-maruchadas", la web quedará en:
//   https://alexmarsanchez.github.io/mis-maruchadas/
// Si algún día usas un dominio propio, cambia "site" y pon base: '/'.
export default defineConfig({
  site: 'https://alexmarsanchez.github.io',
  base: process.env.BASE_PATH ?? '/mis-maruchadas',
  trailingSlash: 'ignore',
});
