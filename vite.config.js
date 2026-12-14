import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' usa caminhos relativos: funciona no GitHub Pages com qualquer nome de repositório
export default defineConfig({
  base: './',
  plugins: [react()],
})
