import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Tip: 开发环境下可通过代理将以 /api 开头的请求转发到后端
// 如需调整代理目标，请修改 target 或改用 .env 变量并在此读取
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 4000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:2120', // 修改为你的后端地址
        changeOrigin: true,
        secure: false,
        rewrite: (p) => p.replace(/^\/api/, '')
      }
    }
  }
})

