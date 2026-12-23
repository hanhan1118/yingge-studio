/* precache manifest and build ID injected by scripts/pwa.mjs. Never accepts a user URL. */
const key = 'yingge-static-' + build
const files = Object.keys(published)
const local = (p) => new URL(p, self.location.origin).href
const clientsBusy = new Set()
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const n of await caches.keys())
        if (n.startsWith('yingge-static-') && n !== key) await caches.delete(n)
      await self.clients.claim()
    })(),
  ),
)
async function verified(p, res) {
  if (!res.ok || res.status !== 200 || res.redirected || res.type !== 'basic') return false
  const buf = await res.arrayBuffer()
  if (buf.byteLength !== published[p][0]) return false
  const sig = await crypto.subtle.digest('SHA-256', buf)
  return (
    Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('') ===
    published[p][1]
  )
}
async function load(c, p) {
  const stored = await c.match(local(p))
  if (stored) return stored
  const res = await fetch(local(p), { cache: 'no-cache' })
  if (await verified(p, res.clone()).catch(() => false)) {
    await c.put(local(p), res.clone()).catch(() => {})
  }
  return res
}
async function localFile(req, p) {
  const cache = await caches.open(key)
  let res = await cache.match(local(p))
  if (!res) {
    if (req.headers.has('range') && !p.endsWith('.mp4')) return fetch(req)
    res = await load(cache, p)
  }
  if (!req.headers.has('range') || res.status !== 200) return res
  const h = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range'))
  const data = await res.blob(),
    size = data.size
  let a = 0,
    b = size - 1
  if (h) {
    if (h[1]) {
      a = Number(h[1])
      if (h[2]) b = Math.min(b, Number(h[2]))
    } else a = Math.max(0, size - Number(h[2]))
  }
  if (!h || a > b)
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } })
  const block = data.slice(a, b + 1, data.type)
  return new Response(block, {
    status: 206,
    headers: {
      'Content-Type': data.type,
      'Content-Length': String(block.size),
      'Content-Range': 'bytes ' + a + '-' + b + '/' + size,
      'Accept-Ranges': 'bytes',
    },
  })
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (u.origin !== self.location.origin || e.request.method !== 'GET' || u.search) return
  const p = u.pathname === '/' ? '/index.html' : u.pathname
  if (!Object.hasOwn(published, p)) return
  e.respondWith(localFile(e.request, p).catch(() => fetch(e.request)))
})
self.addEventListener('message', (e) => {
  const port = e.ports[0],
    action = e.data
  if (!port || !['download', 'check', 'clear'].includes(action)) return
  const send = (data) => port.postMessage(data)
  e.waitUntil(
    (async () => {
      if (action === 'clear') {
        await caches.delete(key)
        send({ clear: true })
        return
      }
      const cache = await caches.open(key)
      const have = new Set((await cache.keys()).map((r) => new URL(r.url).pathname))
      const need = files.filter((p) => !have.has(p))
      if (action === 'check' || !need.length) {
        send({ complete: !need.length })
        return
      }
      let remaining = need.length
      async function next() {
        let p
        while ((p = need.pop())) {
          const res = await load(cache, p)
          if (!res.ok || !(await cache.match(local(p)))) throw Error('offline storage failure')
          send({ progress: Math.round(((files.length - --remaining) / files.length) * 100) })
        }
      }
      await Promise.all([next(), next(), next()])
      send({ complete: true })
    })().catch(() => send({ error: true })),
  )
})
