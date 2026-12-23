import { build } from 'esbuild'
import { copyFileSync, readFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
const dir = 'public/vision'
mkdirSync(dir, { recursive: true })
const d = 'node_modules/@mediapipe/tasks-vision/wasm/'
for (const s of ['vision_wasm_internal', 'vision_wasm_nosimd_internal'])
  for (const x of ['.js', '.wasm']) copyFileSync(d + s + x, dir + '/' + s + x)
const dest = dir + '/lite.task'
const key = createHash('sha256').update(readFileSync(dest)).digest('hex')
if (key !== '59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a')
  throw Error('Unexpected model version')
await build({
  entryPoints: ['src/vision/poseWorker.ts'],
  bundle: true,
  platform: 'browser',
  target: 'es2020',
  format: 'iife',
  outfile: dir + '/runner.js',
  minify: true,
})
for (const ext of ['.js', '.wasm']) {
  const name = 'litert_wasm_compat_internal' + ext
  copyFileSync('node_modules/@litertjs/core/wasm/' + name, dir + '/' + name)
}
await build({
  entryPoints: ['src/vision/cpuWorker.ts'],
  bundle: true,
  platform: 'browser',
  target: 'es2020',
  format: 'iife',
  outfile: dir + '/cpu-runner.js',
  minify: true,
})
console.log('Local pose estimator built. No remote assets.')
