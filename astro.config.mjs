import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // 绑定自己的域名后在这里写 site，canonical 与 og:url 才会输出
  vite: {
    plugins: [tailwindcss()],
  },
});
