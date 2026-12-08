import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const devApiTarget = env.VITE_DEV_API_TARGET || 'http://localhost:9000'
  const devWsTarget = env.VITE_DEV_WS_TARGET || 'ws://localhost:9000'
  // '/monitor/' when served inside Internal System, '/' when standalone
  const base = env.VITE_BUILD_BASE || '/'
  const prefix = base.replace(/\/+$/, '')

  return {
    base,
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        [`${prefix}/api`]: devApiTarget,
        [`${prefix}/ws`]: {
          target: devWsTarget,
          ws: true
        }
      }
    }
  }
})
