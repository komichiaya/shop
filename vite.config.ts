import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite' // 新增插件

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
      imports: ['vue', 'vue-router'],
      dts: true, // 生成自动导入的TypeScript声明文件
    }),
    Components({
      resolvers: [
        ElementPlusResolver({
          importStyle: 'css', // 明确指定样式类型
          directives: true, // 自动导入指令
          version: '2.x', // 明确指定版本
        }),
      ],
      dts: true, // 生成组件声明文件
    }),
    ElementPlus({
      // 新增的样式处理插件
      useSource: false, // 不使用源码模式
      defaultLocale: 'zh-cn', // 设置默认语言
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },

  },
  server: {
    proxy: {
      '/server': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        autoRewrite: true,
        rewrite: (path) => path.replace(/^\/server/, ''),
      },
    },
  },
})
