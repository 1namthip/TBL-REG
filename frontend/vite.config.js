import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __viteDir = path.dirname(fileURLToPath(import.meta.url))
const SHARED_NEWS_FILE = path.resolve(__viteDir, '../backend/data/news_items.json')
const SHARED_EMPLOYEES_FILE = path.resolve(__viteDir, '../backend/data/employees_auth.json')
const SHARED_ADMIN_ALERTS_FILE = path.resolve(__viteDir, '../backend/data/admin_alerts.json')

function tblNewsSyncPlugin() {
  return {
    name: 'tbl-news-sync-middleware',
    configureServer(server) {
      server.middlewares.use('/__tbl_employees_sync', (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        if (req.method === 'GET') {
          try {
            if (!fs.existsSync(SHARED_EMPLOYEES_FILE)) {
              res.end(JSON.stringify({ success: true, employees: [], credentials: {} }))
              return
            }
            const raw = fs.readFileSync(SHARED_EMPLOYEES_FILE, 'utf8')
            const parsed = JSON.parse(raw || '{}')
            res.end(
              JSON.stringify({
                success: true,
                employees: Array.isArray(parsed.employees) ? parsed.employees : [],
                credentials: parsed.credentials && typeof parsed.credentials === 'object' ? parsed.credentials : {}
              })
            )
          } catch {
            res.end(JSON.stringify({ success: true, employees: [], credentials: {} }))
          }
          return
        }

        if (req.method === 'PUT' || req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const payload = JSON.parse(body || '{}')
              const dir = path.dirname(SHARED_EMPLOYEES_FILE)
              if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
              let existing = { employees: [], credentials: {} }
              if (fs.existsSync(SHARED_EMPLOYEES_FILE)) {
                try {
                  existing = JSON.parse(fs.readFileSync(SHARED_EMPLOYEES_FILE, 'utf8') || '{}')
                } catch {
                  existing = { employees: [], credentials: {} }
                }
              }
              const nextStore = {
                employees: Array.isArray(payload.employees) ? payload.employees : existing.employees || [],
                credentials:
                  payload.credentials && typeof payload.credentials === 'object'
                    ? { ...(existing.credentials || {}), ...payload.credentials }
                    : existing.credentials || {},
                updatedAt: new Date().toISOString()
              }
              fs.writeFileSync(SHARED_EMPLOYEES_FILE, JSON.stringify(nextStore, null, 2), 'utf8')
              res.end(JSON.stringify({ success: true, ...nextStore }))
            } catch (err) {
              res.statusCode = 400
              res.end(JSON.stringify({ success: false, error: String(err?.message || err) }))
            }
          })
          return
        }

        res.statusCode = 405
        res.end(JSON.stringify({ success: false, error: 'Method not allowed' }))
      })

      server.middlewares.use('/__tbl_news_sync', (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        if (req.method === 'GET') {
          try {
            if (!fs.existsSync(SHARED_NEWS_FILE)) {
              res.end(JSON.stringify({ success: true, items: [], pushFeed: [] }))
              return
            }
            const raw = fs.readFileSync(SHARED_NEWS_FILE, 'utf8')
            const parsed = JSON.parse(raw || '{}')
            res.end(
              JSON.stringify({
                success: true,
                items: Array.isArray(parsed.items) ? parsed.items : [],
                pushFeed: Array.isArray(parsed.pushFeed) ? parsed.pushFeed : []
              })
            )
          } catch {
            res.end(JSON.stringify({ success: true, items: [], pushFeed: [] }))
          }
          return
        }

        if (req.method === 'PUT' || req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const payload = JSON.parse(body || '{}')
              const dir = path.dirname(SHARED_NEWS_FILE)
              if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
              let existing = { items: [], pushFeed: [] }
              if (fs.existsSync(SHARED_NEWS_FILE)) {
                try {
                  existing = JSON.parse(fs.readFileSync(SHARED_NEWS_FILE, 'utf8') || '{}')
                } catch {
                  existing = { items: [], pushFeed: [] }
                }
              }
              const nextStore = {
                items: Array.isArray(payload.items) ? payload.items.slice(0, 15) : existing.items || [],
                pushFeed: Array.isArray(payload.pushFeed) ? payload.pushFeed.slice(0, 20) : existing.pushFeed || [],
                updatedAt: new Date().toISOString()
              }
              fs.writeFileSync(SHARED_NEWS_FILE, JSON.stringify(nextStore, null, 2), 'utf8')
              res.end(JSON.stringify({ success: true, ...nextStore }))
            } catch (err) {
              res.statusCode = 400
              res.end(JSON.stringify({ success: false, error: String(err?.message || err) }))
            }
          })
          return
        }

        res.statusCode = 405
        res.end(JSON.stringify({ success: false, error: 'Method not allowed' }))
      })

      server.middlewares.use('/__tbl_admin_alerts_sync', (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        const readDiskAlerts = () => {
          try {
            if (!fs.existsSync(SHARED_ADMIN_ALERTS_FILE)) return []
            const raw = fs.readFileSync(SHARED_ADMIN_ALERTS_FILE, 'utf8')
            const parsed = JSON.parse(raw || '{}')
            return Array.isArray(parsed.alerts) ? parsed.alerts : []
          } catch {
            return []
          }
        }
        const writeDiskAlerts = (alerts) => {
          const dir = path.dirname(SHARED_ADMIN_ALERTS_FILE)
          if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
          const nextStore = {
            alerts: Array.isArray(alerts) ? alerts.slice(0, 50) : [],
            updatedAt: new Date().toISOString()
          }
          fs.writeFileSync(SHARED_ADMIN_ALERTS_FILE, JSON.stringify(nextStore, null, 2), 'utf8')
          return nextStore
        }

        if (req.method === 'GET') {
          res.end(JSON.stringify({ success: true, alerts: readDiskAlerts() }))
          return
        }

        if (req.method === 'POST' || req.method === 'PUT') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const payload = JSON.parse(body || '{}')
              const existing = readDiskAlerts()
              let nextAlerts = existing

              if (payload.action === 'append' && payload.alert) {
                nextAlerts = [payload.alert, ...existing.filter((a) => a.id !== payload.alert.id)]
              } else if (payload.action === 'markRead' && payload.id) {
                nextAlerts = existing.map((a) => (a.id === payload.id ? { ...a, read: true } : a))
              } else if (payload.action === 'markAllRead') {
                nextAlerts = existing.map((a) => ({ ...a, read: true }))
              } else if (Array.isArray(payload.alerts)) {
                nextAlerts = payload.alerts
              }

              const saved = writeDiskAlerts(nextAlerts)
              res.end(JSON.stringify({ success: true, ...saved }))
            } catch (err) {
              res.statusCode = 400
              res.end(JSON.stringify({ success: false, error: String(err?.message || err) }))
            }
          })
          return
        }

        res.statusCode = 405
        res.end(JSON.stringify({ success: false, error: 'Method not allowed' }))
      })
    }
  }
}

/**
 * Automatically makes every CSS font-size (px / rem) and --text-* typography
 * token scale smoothly with `--tbl-font-scale` across the entire website
 * (works in both Vite dev HMR and production build without distorting layout spacing).
 */
function transformFontScaleCss(code) {
  const FONT_SIZE_RE = /font-size\s*:\s*(\d+(?:\.\d+)?)(px|rem)(\s*!important)?(?=\s*[;}])/g
  const TEXT_VAR_RE = /(--text-[a-z0-9-]+)\s*:\s*(\d+(?:\.\d+)?)(px|rem)(\s*!important)?(?=\s*[;}])/g

  // Keep :root and html root font-size constant so `1rem` spacing never distorts
  let out = code.replace(FONT_SIZE_RE, (match, num, unit, imp = '', offset, full) => {
    const before = full.slice(Math.max(0, offset - 220), offset)
    const lastOpen = before.lastIndexOf('{')
    const selectorChunk = lastOpen >= 0 ? before.slice(Math.max(0, lastOpen - 80), lastOpen) : ''
    if (/(?:^|[,}\s])(:root|html)\s*$/.test(selectorChunk.trim())) {
      return match
    }
    return `font-size: calc(${num}${unit} * var(--tbl-font-scale, 1))${imp}`
  })

  out = out.replace(TEXT_VAR_RE, (match, varName, num, unit, imp = '') => {
    if (varName.endsWith('--line-height')) return match
    return `${varName}: calc(${num}${unit} * var(--tbl-font-scale, 1))${imp}`
  })

  return out
}

function tblGlobalFontScalePlugin() {
  return {
    name: 'tbl-global-font-scale',
    // Runs right after @tailwindcss/vite compiles CSS and before vite:css-post bundles it
    transform(code, id) {
      const cleanId = id.split('?')[0]
      if (!cleanId.endsWith('.css')) return null
      const transformed = transformFontScaleCss(code)
      if (transformed === code) return null
      return { code: transformed, map: null }
    },
    // Safety net for any CSS emitted during production bundle generation
    generateBundle(_, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === 'asset' && item.fileName.endsWith('.css') && typeof item.source === 'string') {
          item.source = transformFontScaleCss(item.source)
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tblNewsSyncPlugin(),
    tailwindcss(),
    tblGlobalFontScalePlugin(),
    react(),
  ],
})
