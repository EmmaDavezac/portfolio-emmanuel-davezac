import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://portfolio-emmanuel-davezac.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
