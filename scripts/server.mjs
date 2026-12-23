#!/usr/bin/env node
/** Static-only preview. No endpoint accepts form data, uploads or personal records. */
import { createServer } from 'node:http'
import { createReadStream, statSync, realpathSync } from 'node:fs'
import { dirname, resolve, extname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createBrotliCompress, createGzip, constants } from 'node:zlib'
const root = realpathSync(resolve(dirname(fileURLToPath(import.meta.url)), '../dist'))
const local = !process.argv.includes('--host')
const port = +process.env.PORT || 3000
const host = local ? '127.0.0.1' : '0.0.0.0'
const types = {
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.wasm': 'application/wasm',
  '.task': 'application/octet-stream',
  '.mp4': 'video/mp4',
}
const policy = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' blob:",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'none'",
  "frame-src 'none'",
].join('; ')
const server = createServer((req, res) => {
  const fail = (code, msg) => {
    res.writeHead(code, { 'Content-Type': 'text/plain;charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(msg)
  }
  res.setHeader('Content-Security-Policy', policy)
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader(
    'Permissions-Policy',
    'camera=(self), microphone=(), geolocation=(), display-capture=()',
  )
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD')
    return fail(405, 'Method not allowed')
  }
  let pathname, file, stat
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost/').pathname)
    if (pathname === '/') pathname = '/index.html'
    if (
      pathname.startsWith('//') ||
      pathname.includes('\\') ||
      pathname.includes('\0') ||
      pathname.split('/').some((p) => p.startsWith('.'))
    )
      throw Error()
    file = realpathSync(resolve(root, '.' + pathname))
    stat = statSync(file)
    if (!file.startsWith(root + sep) || !stat.isFile() || !types[extname(file)]) throw Error()
  } catch {
    return fail(404, 'Not found')
  }
  const size = stat.size,
    type = types[extname(file)]
  const id = '"' + size.toString(16) + '-' + Math.floor(stat.mtimeMs).toString(16) + '"'
  res.setHeader('ETag', id)
  res.setHeader(
    'Cache-Control',
    pathname.startsWith('/assets/') ? 'private, max-age=2592000, immutable' : 'private, no-cache',
  )
  res.setHeader('Content-Type', type)
  res.setHeader('Vary', 'Accept-Encoding')
  res.setHeader('Accept-Ranges', 'bytes')
  if (req.headers['if-none-match'] === id && !req.headers.range) {
    res.writeHead(304)
    return res.end()
  }
  const range = req.headers.range
  let start = 0,
    end = size - 1
  if (range) {
    const g = /^bytes=(\d*)-(\d*)$/.exec(range)
    if (g) {
      if (g[1]) {
        start = +g[1]
        if (g[2]) end = Math.min(+g[2], end)
      } else start = Math.max(0, size - Number(g[2]))
    }
    if (
      !g ||
      start > end ||
      start < 0 ||
      !Number.isSafeInteger(start) ||
      !Number.isSafeInteger(end)
    ) {
      res.setHeader('Content-Range', 'bytes */' + size)
      return fail(416, 'Invalid byte range')
    }
    res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size)
  }
  let encoder
  const accepts = req.headers['accept-encoding'] || ''
  if (!range && size > 2200 && /^(text|application\/(wasm|json))/.test(type)) {
    if (/\bbr\b/.test(accepts)) {
      encoder = createBrotliCompress({ params: { [constants.BROTLI_PARAM_QUALITY]: 4 } })
      res.setHeader('Content-Encoding', 'br')
    } else if (/\bgzip\b/.test(accepts)) {
      encoder = createGzip({ level: 4 })
      res.setHeader('Content-Encoding', 'gzip')
    }
  }
  if (!encoder) res.setHeader('Content-Length', end - start + 1)
  res.writeHead(range ? 206 : 200)
  if (req.method === 'HEAD') {
    encoder?.destroy()
    return res.end()
  }
  const stream = createReadStream(file, { start, end })
  stream.on('error', () => res.destroy())
  res.on('close', () => {
    stream.destroy()
    encoder?.destroy()
  })
  if (encoder) {
    encoder.on('error', () => res.destroy())
    stream.pipe(encoder).pipe(res)
  } else stream.pipe(res)
})
server.listen(port, host, () =>
  console.log('英歌习舞堂 listening at http://' + (local ? '127.0.0.1' : host) + ':' + port + '/'),
)
process.on('SIGTERM', () => server.close(() => process.exit(0)))
