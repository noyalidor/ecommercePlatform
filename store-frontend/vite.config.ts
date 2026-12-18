import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
const apiProxy = {
  target: process.env.VITE_API_TARGET || "http://127.0.0.1:3000",
  changeOrigin: true,
};

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    proxy: {
      "/auth": apiProxy,
      "/users": apiProxy,
      "/books": apiProxy,
      "/categories": apiProxy,
      "/genres": apiProxy,
      "/cart": apiProxy,
      "/orders": apiProxy,
      "/order-items": apiProxy,
      "/addresses": apiProxy,
    },
  },
})
