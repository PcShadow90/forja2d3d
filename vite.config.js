import { defineConfig } from 'vite';

// A base relativa mantém a aplicação funcional no Tauri e por duplo clique no dist.
// O GitHub Pages usa a base do repositório para resolver assets publicados.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/forja2d3d/' : './',
  build: {
    target: 'es2022',
    sourcemap: false,
    emptyOutDir: true
  },
  server: {
    host: '127.0.0.1',
    strictPort: true,
    port: 5173
  }
});
