// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  // 'server': todo el sitio se renderiza por request, para que el
  // middleware de contrasena vea las cookies reales en cada pagina
  // (en 'static' las paginas prerenderizadas no reciben el request real).
  output: 'server',
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
});
