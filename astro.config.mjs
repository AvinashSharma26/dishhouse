import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dishhouse.in',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
