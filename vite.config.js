import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // NOTE: `frame-ancestors` is ignored when delivered via a <meta> CSP.
  // It must be delivered via the HTTP `Content-Security-Policy` response header.
  // We set it here for dev + preview. For production static hosting, configure
  // your web server / platform headers similarly.
  server: {
    headers: {
      'Content-Security-Policy': "frame-ancestors 'none'",
      'X-Frame-Options': 'DENY',
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5174',
        changeOrigin: true,
      },
    },
  },
  preview: {
    headers: {
      'Content-Security-Policy': "frame-ancestors 'none'",
      'X-Frame-Options': 'DENY',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-syntax-highlighter')) return 'syntax-highlighter'
            if (id.includes('dompurify')) return 'dompurify'
            return 'vendor'
          }
        },
      },
    },
  },
})
