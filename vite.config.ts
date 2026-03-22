import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
        'lib0': path.resolve(__dirname, 'node_modules/lib0'),
        'yjs': path.resolve(__dirname, 'node_modules/yjs'),
      },
    },
    optimizeDeps: {
      include: ['yjs', 'lib0', 'y-indexeddb'],
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
