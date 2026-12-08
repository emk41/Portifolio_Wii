// astro.config.mjs
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark'; // <-- Importante

export default defineConfig({
  markdown: {
    processor: unified({ // <-- Em vez de remarkPlugins direto na raiz
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
});