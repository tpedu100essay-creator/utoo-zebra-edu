import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const isSingle = process.env.SINGLE_FILE === 'true';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    ...(isSingle ? [viteSingleFile()] : []),
  ],
  build: {
    outDir: isSingle ? 'dist-single' : 'dist',
    assetsInlineLimit: isSingle ? 100000000 : 150000,
  },
});
