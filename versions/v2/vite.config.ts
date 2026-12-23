import { defineConfig, type Connect, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Static hosts send /v2 to /v2/ on their own; Vite's local servers do not.
const addSlash: Connect.NextHandleFunction = (req, res, next) => {
  if (req.url !== '/v2') return next()
  res.writeHead(302, { Location: '/v2/' }).end()
}
const trailingSlash: Plugin = {
  name: 'v2-trailing-slash',
  configureServer: (server) => void server.middlewares.use(addSlash),
  configurePreviewServer: (server) => void server.middlewares.use(addSlash),
}

export default defineConfig({
  plugins: [react(), trailingSlash],
  base: process.env.DEPLOY_BASE ?? '/v2/',
  build: { outDir: 'dist/v2', emptyOutDir: true },
})
