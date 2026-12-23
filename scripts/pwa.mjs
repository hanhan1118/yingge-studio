import { readFileSync, writeFileSync, statSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
const folder = 'dist/'
const hash = (raw) => createHash('sha256').update(raw).digest('hex')
const published = {}
let bytes = 0
for (const p of readdirSync(folder, { recursive: true }).sort()) {
  if (!statSync(folder + p).isFile() || p === 'sw.js') continue
  const raw = readFileSync(folder + p)
  published['/' + p.replaceAll('\\', '/')] = [raw.length, hash(raw)]
  bytes += raw.length
}
const src = readFileSync('scripts/sw-source.js', 'utf8')
const files = JSON.stringify(published),
  build = hash(files + src).slice(0, 15)
writeFileSync(
  'dist/sw.js',
  'const build=' + JSON.stringify(build) + ',published=' + files + '\n' + src,
)
console.log(
  'Offline version',
  build,
  Object.keys(published).length,
  'static files,',
  Math.round(bytes / 1048576) + ' MiB',
)
