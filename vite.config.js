import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'
import { createPreviewHandlers } from './server/sanityPreview.js'

function localPreviewApi(env) {
  const handlers = createPreviewHandlers(env)
  const routes = {
    '/api/sanity-preview/enable': handlers.enable,
    '/api/sanity-preview/disable': handlers.disable,
    '/api/sanity-preview/status': handlers.status,
    '/api/sanity-preview/query': handlers.query,
  }

  function install(server) {
    server.middlewares.use((request, response, next) => {
      const route = routes[new URL(request.url || '/', 'http://localhost').pathname]
      if (!route) return next()
      Promise.resolve(route(request, response)).catch(() => {
        response.statusCode = 500
        response.end('Preview request failed.')
      })
    })
  }

  return {
    name: 'havenly-local-sanity-preview-api',
    configureServer: install,
    configurePreviewServer: install,
  }
}

export default defineConfig(({ mode }) => {
  const localEnv = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  return {
    plugins: [vue(), localPreviewApi(localEnv)],
  }
})
