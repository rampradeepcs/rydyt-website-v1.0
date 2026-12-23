import { existsSync } from 'node:fs'
import type { Server as HttpServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { createServer, defineConfig, type Connect, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Static hosts send /v1 to /v1/ on their own; Vite's local servers do not.
const addSlash: Connect.NextHandleFunction = (req, res, next) => {
  if (req.url !== '/v1') return next()
  res.writeHead(302, { Location: '/v1/' }).end()
}
const trailingSlash: Plugin = {
  name: 'v1-trailing-slash',
  configureServer: (server) => void server.middlewares.use(addSlash),
  configurePreviewServer: (server) => void server.middlewares.use(addSlash),
}

// Local convenience: this server also hosts the sibling versions, so every
// version is on one port. Production builds are unaffected.
const SIBLINGS = [
  { base: '/v0/', folder: '../..' },
  { base: '/v2/', folder: '../v2' },
]
const siblings: Plugin = {
  name: 'serve-sibling-versions',
  async configureServer(server) {
    for (const { base, folder } of SIBLINGS) {
      const root = fileURLToPath(new URL(folder, import.meta.url))
      if (!existsSync(root)) continue
      const app = await createServer({
        configFile: false,
        root,
        base,
        plugins: [react()],
        server: { middlewareMode: true, hmr: { server: server.httpServer as HttpServer } },
      })
      server.middlewares.use((req, res, next) => {
        if (req.url === base.slice(0, -1)) return void res.writeHead(302, { Location: base }).end()
        if (req.url?.startsWith(base)) return app.middlewares(req, res, next)
        next()
      })
      server.httpServer?.once('close', () => void app.close())
    }
  },
}

// The site lives at /v1/. DEPLOY_BASE overrides that when the host adds its own
// prefix, as GitHub Pages does (/rydyt-website-v1.0/v1/).
// PORT is assigned by the Claude Code preview harness (autoPort)
export default defineConfig({
  plugins: [react(), trailingSlash, siblings],
  base: process.env.DEPLOY_BASE ?? '/v1/',
  // Built into dist/v1 so the contents of dist/ can be uploaded to the web root.
  build: { outDir: 'dist/v1', emptyOutDir: true },
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
  preview: {
    port: process.env.PORT ? Number(process.env.PORT) : 4173,
  },
})
