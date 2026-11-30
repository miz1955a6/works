/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages のプロジェクトサイト（https://<user>.github.io/<repo>/）ではサブパスで配信される。
// ワークフローが BASE_PATH=/<repo>/ を渡す。ユーザーサイトへ移すときは '/' のままでよい。
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
