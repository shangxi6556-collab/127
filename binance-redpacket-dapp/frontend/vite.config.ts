import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',  // 确保是根路径
  build: {
    outDir: 'dist',  // Vercel 默认读取 dist
    assetsDir: 'assets'
  }
})