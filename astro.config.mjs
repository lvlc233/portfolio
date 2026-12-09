import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const siteConfig = JSON.parse(
  readFileSync(new URL('./portfolio.config.json', import.meta.url), 'utf8'),
);

export default defineConfig({
  // 域名在控制台里填，留空时不输出 canonical 与 og:url
  ...(siteConfig.siteUrl ? { site: siteConfig.siteUrl } : {}),
  vite: {
    plugins: [tailwindcss()],
  },
});
