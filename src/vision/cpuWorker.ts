import { keep } from './landmarks'

// WebGL-free worker. Only the two fixed, uncompressed TFLites in the pinned
// Google Pose Landmarker Lite bundle are accepted, never a user-supplied model.
import { loadAndCompile, loadLiteRt, Tensor } from '@litertjs/core'
import type { Detected, RawPoint } from './inference'

const scope = self as unknown as DedicatedWorkerGlobalScope
type Model = Awaited<ReturnType<typeof loadAndCompile>>
let detector: Model, landmark: Model
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x))
async function create() {
  await loadLiteRt('/vision/litert_wasm_compat_internal.js')
  const response = await fetch('/vision/lite.task')
  if (!response.ok) throw Error('Missing pose model')
  const buf = await response.arrayBuffer(),
    view = new DataView(buf)
  function modelAt(header: number, name: string, size: number) {
    const start = header + 30,
      len = view.getUint16(header + 26, true)
    const file = new TextDecoder().decode(new Uint8Array(buf, start, len))
    if (
      view.getUint32(header, true) !== 0x04034b50 ||
      view.getUint16(header + 8, true) !== 0 ||
      view.getUint32(header + 18, true) !== size ||
      file !== name
    )
      throw Error('Wrong model variant')
    return new Uint8Array(buf, start + len + view.getUint16(header + 28, true), size)
  }
  detector = await loadAndCompile(modelAt(2, 'pose_detector.tflite', 2959078), {
    accelerator: 'wasm',
    cpuOptions: { numThreads: 1 },
  })
  landmark = await loadAndCompile(modelAt(2959132, 'pose_landmarks_detector.tflite', 2818390), {
    accelerator: 'wasm',
    cpuOptions: { numThreads: 1 },
  })
}

const ctx = new OffscreenCanvas(256, 256).getContext('2d', {
  willReadFrequently: true,
  alpha: false,
})!
const floats = new Float32Array(256 * 256 * 3)
async function run(
  m: Model,
  image: ImageBitmap,
  d: 224 | 256,
  size: number,
  x: number,
  y: number,
  angle = 0,
) {
  ctx.resetTransform()
  ctx.fillStyle = 'black'
  ctx.fillRect(0, 0, 256, 256)
  ctx.translate(d / 2, d / 2)
  ctx.rotate(-angle)
  ctx.scale(d / size, d / size)
  ctx.drawImage(image, -x, -y)
  const a = ctx.getImageData(0, 0, d, d).data
  const sub = d === 224 ? 1 : 0,
    div = d === 224 ? 127.5 : 255
  for (let i = 0, j = 0; i < a.length; i += 4) {
    floats[j++] = a[i] / div - sub
    floats[j++] = a[i + 1] / div - sub
    floats[j++] = a[i + 2] / div - sub
  }
  const input = Tensor.fromTypedArray(floats.subarray(0, d * d * 3), [1, d, d, 3])
  let outputs: Tensor[] | undefined
  try {
    outputs = await m.run(input)
    // Only the 12 body joints are refined. Other channels, the mask and world
    // coordinates never leave the worker, and all tensors are released per frame.
    const sizes = d === 224 ? [2254 * 12, 2254] : [195, 1]
    const result = sizes.map((n, i) => {
      const value = outputs![i].toTypedArray()
      if (!(value instanceof Float32Array) || value.length !== n)
        throw Error('Unexpected pose tensor')
      return value.slice()
    })
    if (d === 256 && result[1][0] >= 0.53) {
      const heat = outputs[3].toTypedArray()
      if (heat instanceof Float32Array && heat.length === 64 * 64 * 39) refine(result[0], heat)
    }
    return result
  } finally {
    outputs?.forEach((v) => v.delete())
    input.delete()
    ctx.resetTransform()
    ctx.clearRect(0, 0, 256, 256)
    floats.fill(0)
  }
}
// Local, confidence-weighted heatmap center in the same 7 by 7 neighborhood
// as the public pose detector graph. If confidence is low keep the regression.
function refine(points: Float32Array, heat: Float32Array) {
  for (const k of keep) {
    const i = 5 * k,
      cx = Math.floor(points[i] / 4),
      cy = Math.floor(points[i + 1] / 4)
    if (cx < 0 || cy < 0 || cx >= 64 || cy >= 64) continue
    let mx = 0,
      my = 0,
      peak = 0,
      total = 0
    for (let row = Math.max(cy - 3, 0); row <= Math.min(63, cy + 3); row++) {
      for (let col = Math.max(cx - 3, 0); col <= Math.min(63, cx + 3); col++) {
        const p = sigmoid(heat[(row * 64 + col) * 39 + k])
        mx += col * p
        my += row * p
        total += p
        peak = Math.max(peak, p)
      }
    }
    if (peak >= 0.5 && total > 0) {
      points[i] = (mx * 4) / total
      points[i + 1] = (my * 4) / total
    }
  }
}
// SSD anchors for the 224 by 224 Google detector. All coordinates below are
// in original image pixels until normalized just before posting the result.
const anchors: number[][] = []
for (const [n, repeat] of [
  [28, 2],
  [14, 2],
  [7, 6],
])
  for (let i = 0; i < n * n; i++)
    for (let k = 0; k < repeat; k++)
      anchors.push([((i % n) + 0.5) / n, (Math.floor(i / n) + 0.5) / n])
type Box = { x: number; y: number; w: number; h: number; weight: number; roi: number[] }
function overlaps(a: Box, b: Box) {
  const span = (x: number, p: number, y: number, q: number) =>
    Math.max(0, Math.min(x + p / 2, y + q / 2) - Math.max(x - p / 2, y - q / 2))
  const area = span(a.x, a.w, b.x, b.w) * span(a.y, a.h, b.y, b.h)
  return area > 0.3 * (a.w * a.h + b.w * b.h - area)
}

function findRegions(boxes: Float32Array, scores: Float32Array, w: number, h: number) {
  const length = Math.max(w, h)
  const proposals: Box[] = []
  for (let i = 0; i < 2254; i++) {
    const weight = sigmoid(scores[i])
    if (!(weight >= 0.53)) continue
    const [ax, ay] = anchors[i],
      u = (ax - 0.5) * length + w / 2,
      v = (ay - 0.5) * length + h / 2
    const a = (j: number) => (boxes[i * 12 + j] * length) / 224
    if (a(2) <= 0 || a(3) <= 0) continue
    proposals.push({
      weight,
      x: u + a(0),
      y: v + a(1),
      w: a(2),
      h: a(3),
      roi: [u + a(4), v + a(5), u + a(6), v + a(7)],
    })
  }
  proposals.sort((a, b) => b.weight - a.weight)
  const top = proposals[0]
  if (!top) return []
  const roi = [0, 0, 0, 0]
  let sum = 0
  for (const b of proposals) {
    // Fail closed on a second independent confident detection. Do not choose an identity.
    if (!overlaps(top, b)) return [top.roi, b.roi]
    b.roi.forEach((v, i) => {
      roi[i] += v * b.weight
    })
    sum += b.weight
  }
  return [roi.map((x) => x / sum)]
}

async function infer(im: ImageBitmap): Promise<Detected> {
  const w = im.width,
    h = im.height
  const [boxes, scores] = await run(detector, im, 224, Math.max(w, h), w / 2, h / 2)
  const regions = findRegions(boxes, scores, w, h)
  if (regions.length !== 1) return regions.map(() => [])
  const [x, y, topX, topY] = regions[0],
    size = 2.5 * Math.hypot(topX - x, topY - y)
  if (!(size >= 12 && size < 6 * Math.max(w, h))) return []
  const angle = Math.atan2(topX - x, y - topY)
  const [values, flag] = await run(landmark, im, 256, size, x, y, angle)
  if (!(flag[0] >= 0.53)) return []
  const cos = (Math.cos(angle) * size) / 256,
    sin = (Math.sin(angle) * size) / 256
  return [
    keep.map((k): RawPoint => {
      const dx = values[k * 5] - 128,
        dy = values[k * 5 + 1] - 128
      return [
        (x + cos * dx - sin * dy) / w,
        (y + sin * dx + cos * dy) / h,
        sigmoid(Math.min(values[k * 5 + 3], values[k * 5 + 4])),
      ]
    }),
  ]
}
scope.onmessage = async ({ data: { action, image } }) => {
  try {
    if (action === 'init') {
      await create()
      scope.postMessage({ ready: true })
    } else if (action === 'infer') scope.postMessage({ people: await infer(image) })
  } catch (e) {
    scope.postMessage({ error: String(e) })
  } finally {
    image?.close()
  }
}
