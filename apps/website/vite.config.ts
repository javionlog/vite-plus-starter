import { AntdvNextResolver } from '@antdv-next/auto-import-resolver'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite-plus'

const dirname = fileURLToPath(new URL('.', import.meta.url))

const getPath = (path: string) => {
  return resolve(dirname, path)
}

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: (source: string, filename: string) =>
          filename.replaceAll('\\', '/').split('?')[0] ===
          getPath('src/styles/variables.scss').replaceAll('\\', '/')
            ? source
            : `@use "@/styles/variables.scss" as *;\n${source}`,
      },
    },
  },
  plugins: [
    vue(),
    vueJsx(),
    tailwindcss(),
    Components({
      dirs: ['src/components'],
      prefix: 'Gl',
      dts: 'src/types/components.d.ts',
      resolvers: [AntdvNextResolver()],
    }),
  ],
  resolve: {
    alias: {
      '@': getPath('src'),
    },
  },
})
