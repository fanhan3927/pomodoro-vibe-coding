import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// 相对 base：兼容 GitHub Pages 项目子路径（/pomodoro-vibe-coding/）
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
