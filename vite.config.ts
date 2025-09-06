import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueJsx(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/styles/responsive.scss" as *;`,
      },
    },
  },
  optimizeDeps: {
    include: [
      // 预构建时将echarts相关模块合并为单个文件
      'echarts/core',
      'echarts/charts',
      'echarts/components',
      'echarts/renderers',
      // 也可以直接包含整个echarts以获得更好的合并效果
      'echarts',
    ],
    // 强制预构建，即使在生产环境也会应用
    force: false,
    // 排除不需要预构建的模块
    exclude: [],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // 将 echarts 相关模块打包到单独的 chunk
          if (id.includes('echarts')) {
            return 'echarts-vendor'
          }
          // 将 Vue 相关库打包到单独的 chunk
          if (id.includes('vue') || id.includes('vue-router')) {
            return 'vue-vendor'
          }
          // 将 node_modules 中的其他依 赖打包到 vendor chunk
          if (id.includes('node_modules')) {
            return 'vendor'
          }
        },
        // 优化 chunk 大小
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId
          if (facadeModuleId) {
            return '[name].[hash].js'
          }
          return 'chunks/[name].[hash].js'
        },
      },
    },
    // 设置 chunk 大小警告限制
    chunkSizeWarningLimit: 1000,
  },
})
