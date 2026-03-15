import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    //host:'localhost',
    port:3000,
    host:"0.0.0.0",
    // origin:"http://0.0.0.0:3000"
  }
})
