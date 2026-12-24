/** Bake the same Three.js rig into small WebP atlases for low-power devices. */
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { mkdirSync, writeFileSync } from 'node:fs'
const out = 'public/xiaobang'
mkdirSync(out + '/atlas', { recursive: true })
const mode = process.argv[2] || 'all'
const server = await createServer({
  server: { hmr: false, host: '127.0.0.1', port: 5192, strictPort: true },
})
await server.listen()
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
})
async function stage(size, scene = 'stage') {
  const p = await browser.newPage()
  p.on('pageerror', (e) => console.error(e))
  p.on('console', (e) => {
    if (e.type() === 'error') console.error(e.text())
  })
  await p.goto('http://127.0.0.1:5192/scripts/art/' + scene + '.html?size=' + size)
  await p.waitForFunction(() => window.ready)
  return p
}
async function save(page, path, args, method = 'draw') {
  const data = await page.evaluate(([fn, a]) => window[fn](...a), [method, args])
  const buf = Buffer.from(data, 'base64')
  writeFileSync(path + '.webp', buf)
  console.log(path, buf.length)
}
try {
  if (mode === 'lion' || mode === 'all') {
    const p = await stage(840, 'lion')
    await save(p, out + '/lion', [840, false], 'lion')
    await save(p, out + '/lion-beats', [224, true], 'lion')
    await p.close()
  }
  if (mode === 'still' || mode === 'all') {
    let p = await stage(1120)
    await save(p, out + '/views', [], 'views')
    for (const [i, pose] of [
      [-1, 0, 0],
      [1, 0, -0.24],
      [2, 2, 0],
      [3, 0, 0.2],
      [4, 0, -0.18],
      [1, 4, 0.2],
    ].entries())
      await save(p, out + '/cover' + i, [...pose, 0.952])
    await p.close()
    p = await stage(350)
    for (let n = 0; n < 5; n++)
      for (let t = 0; t < 8; t++) await save(p, out + '/' + n + '-' + t, [n, t, 0, 0.89])
    await p.close()
  }
  if (mode === 'atlas' || mode === 'all') {
    const p = await stage(490)
    for (let n = 0; n < 6; n++)
      for (let t = 0; t < (n === 5 ? 24 : 8); t++)
        await save(p, out + '/atlas/' + n + '-' + t, [n, t], 'sheet')
  }
} finally {
  await browser.close()
  await server.close()
}
