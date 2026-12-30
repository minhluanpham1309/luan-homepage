import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luan-homepage.vercel.app',
  trailingSlash: 'always',
  // Giữ khoảng trắng giữa các phần tử inline như HTML thường.
  compressHTML: true,
});
