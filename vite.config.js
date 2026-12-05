import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

   server: {
    proxy: {
      '/api': {
        target: 'https://restaurant.zcoder.space/',
        changeOrigin: true, // This changes the Origin header
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '/api')
      }
    }
  }


})

// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     port: 5173,
//     proxy: {
//       '/api': {
//         target: 'https://api.local.test', // your Laravel API base
//         changeOrigin: true,
//         secure: false, // allow self-signed dev cert
//       },
//       '/sanctum': {
//         target: 'https://api.local.test',
//         changeOrigin: true,
//         secure: false,
//       },
//     },
//   },
// })
