import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
const site = JSON.parse(readFileSync(new URL('./config/site.json', import.meta.url), 'utf8'))
const manifest = JSON.stringify({
  name: site.name, short_name: 'IC Store', id: './', start_url: './#/explore',
  scope: './', display: 'standalone', theme_color: '#f6f7f9', background_color: '#f6f7f9',
  icons: [{src:'./site-favicon.png', sizes:'528x528', type:'image/png'}]
})
const storeManifest = {
  name: 'store-manifest',
  configureServer(server) {
    server.middlewares.use((req,res,next)=>{
      if (!req.url?.endsWith('/store-manifest.json')) return next()
      res.setHeader('Content-Type','application/manifest+json')
      res.end(manifest)
    })
  },
  generateBundle() {
    this.emitFile({type:'asset', fileName:'store-manifest.json', source:manifest})
  }
}
export default defineConfig({
  root: 'web',
  plugins: [storeManifest, { name: 'site-brand', transformIndexHtml: html => html.replaceAll('%SITE_NAME%', site.name).replaceAll('%SITE_YEAR%', String(new Date().getUTCFullYear())) }],
  base: process.env.PUBLIC_BASE_PATH || (process.env.GITHUB_ACTIONS && process.env.GITHUB_REPOSITORY ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/` : '/'),
  build: { outDir: '../dist', emptyOutDir: true, target: 'es2020' },
  server: { proxy: { '/api': { target: 'https://icp-api.io', changeOrigin: true, secure: true } } }
})
