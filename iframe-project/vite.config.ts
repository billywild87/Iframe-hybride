import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],

  // dev  : base = '/'     → http://localhost:5173/
  // prod : base = '/app/' → servi par PHP sous /app/
  base: command === 'build' ? '/app/' : '/',

  build: {
    outDir: '../app',
    emptyOutDir: true,
  },
}))
