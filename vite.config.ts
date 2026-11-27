import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// "/portfolio/" é o caminho do GitHub Pages (usuario.github.io/portfolio).
// Em um domínio próprio, troque por "/" e ajuste index.html e public/404.html.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
})
