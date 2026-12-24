/* Xiaobang, a young Yingge dancer. Articulated geometry shared by the real-time
   player, consent-based retargeting and the offline sprite renderer. */
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { minus, plus, rad, sides, sign, type Pose, type V } from '../motion/dance.ts'

const TAU = 2 * Math.PI,
  G = T.Group,
  V3 = T.Vector3
const ink = '#21191b',
  red = '#bc171f',
  red2 = '#d01a21',
  ruby = '#961722',
  sun = '#e2591a',
  skin = '#ffc2a9',
  forest = '#0a543a',
  white = '#fffbf7',
  gold = '#dda047',
  flare = '#ffcd73'
type Parent = T.Object3D
type Tint = 'soft' | 'metal' | 'glass' | 'matte'
type Piece = Record<string, T.Group>
const vec = (v: V) => new V3(...v)
export function group(base: Parent) {
  let obj = new G()
  base.add(obj)
  return obj
}

function materials() {
  const make = (shine: number, spec: number) =>
    new T.MeshPhongMaterial({
      vertexColors: true,
      shininess: shine,
      specular: spec,
      side: T.DoubleSide,
    })
  return {
    soft: make(20, 0x211918),
    metal: make(35, 0x866341),
    matte: make(10, 0x0d0a0a),
    glass: make(78, 0x5d4d40),
  }
}

const materialsByClass = materials()
function mesh(parent: Parent, geo: T.BufferGeometry, color: string, tint: Tint = 'soft') {
  const c = new T.Color(color),
    pos = geo.attributes.position,
    cols = new Float32Array(pos.count * 3)
  geo.computeBoundingBox()
  const min = geo.boundingBox!.min.y,
    max = Math.max(geo.boundingBox!.max.y - min, 0.0001)
  for (let i = 0; i < pos.count; i++) {
    const q = (pos.getY(i) - min) / max
    cols[3 * i] = c.r * (0.735 + 0.265 * q)
    cols[3 * i + 1] = c.g * (0.59 + 0.41 * q)
    cols[3 * i + 2] = c.b * (0.63 + 0.37 * q)
  }
  geo.setAttribute('color', new T.BufferAttribute(cols, 3))
  const o = new T.Mesh(geo, materialsByClass[tint])
  parent.add(o)
  return o
}

export function ell(
  base: Parent,
  col: string,
  x: number,
  y: number,
  z: number,
  a: number,
  b: number,
  c: number,
  rot = 0,
  tint: Tint = 'soft',
  N = 18,
) {
  const detail = Math.min(N, Math.max(7, Math.round(6 + Math.sqrt(Math.max(a, b, c)) * 33)))
  const geo = new T.SphereGeometry(1, detail, Math.max(5, Math.round(detail * 0.62)))
  geo.scale(a, b, c)
  let m = mesh(base, geo, col, tint)
  m.position.set(x, y, z)
  m.rotation.z = rot
  return m
}
// Ring profiles along +Y, with optional displacement in x,z.
type Ring = [number, number, number, number?, number?]
function shape(base: Parent, color: string, list: Ring[], tint: Tint = 'soft', N = 28, pleat = 0) {
  const pts: number[] = [],
    idx: number[] = []
  list.forEach(([y, w, d, x = 0, z = 0], i) => {
    for (let u = 0; u < N; u++) {
      const a = (u * TAU) / N,
        rad = 1 + pleat * Math.cos(a * 8 + i * 0.13)
      pts.push(w * Math.cos(a) * rad + x, y, z + d * Math.sin(a) * rad)
      if (i) {
        const j = i * N + u,
          k = i * N + ((u + 1) % N)
        idx.push(j - N, j, k, k, k - N, j - N)
      }
    }
  })
  const last = (list.length - 1) * N
  for (let u = 1; u < N - 1; u++) idx.push(0, u, u + 1, last, last + u + 1, last + u)
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return mesh(base, geo, color, tint)
}

export function line(
  base: Parent,
  col: string,
  points: V[],
  r: number,
  tint: Tint = 'soft',
  detail = 14,
) {
  const c = new T.CatmullRomCurve3(points.map(vec))
  return mesh(base, new T.TubeGeometry(c, detail, r, r < 0.012 ? 5 : 8, false), col, tint)
}

export function ring(
  base: Parent,
  col: string,
  x: number,
  y: number,
  z: number,
  r: number,
  b: number,
  tint: Tint = 'metal',
) {
  const o = mesh(base, new T.TorusGeometry(r, b, 9, 36), col, tint)
  o.position.set(x, y, z)
  return o
}

function strip(
  base: Parent,
  col: string,
  y: number,
  w: number,
  d: number,
  h: number,
  tint: Tint = 'metal',
) {
  return shape(
    base,
    col,
    [
      [y - h * 0.52, w * 0.92, d * 0.92],
      [y - h * 0.42, w, d],
      [y + h * 0.38, w, d],
      [y + h * 0.52, w * 0.92, d * 0.92],
    ],
    tint,
  )
}

export function charm(base: Parent, x: number, y: number, z: number, r: number) {
  const a = group(base)
  a.position.set(x, y, z)
  a.scale.setScalar(r)
  ell(a, gold, 0, 0, 0, 1, 1, 0.34, 0, 'metal')
  ring(a, flare, 0, 0, 0.23, 0.85, 0.086)
  ell(a, ruby, 0, 0, 0.25, 0.74, 0.74, 0.15)
  for (let i = 0; i < 6; i++) {
    const t = (i * Math.PI) / 3
    ell(a, flare, 0.44 * Math.sin(t), 0.44 * Math.cos(t), 0.39, 0.13, 0.235, 0.08, -t, 'metal', 10)
  }
  ell(a, sun, 0, 0, 0.435, 0.265, 0.265, 0.18, 0, 'metal')
}

export function bake(root: Parent) {
  // Bake offsets and consolidate draw calls within each independently moving bone.
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert(),
    buckets = new Map<T.Material, T.BufferGeometry[]>()
  const remove: T.Mesh[] = []
  root.traverse((c) => {
    if (c === root || !(c instanceof T.Mesh) || c.userData.keep || c.material.map) return
    const geo: T.BufferGeometry = c.geometry
    geo.deleteAttribute('uv')
    geo.applyMatrix4(inv.clone().multiply(c.matrixWorld))
    if (!buckets.has(c.material)) buckets.set(c.material, [])
    buckets.get(c.material)!.push(geo)
    remove.push(c)
  })
  for (const obj of remove) obj.removeFromParent()
  for (const [mat, list] of buckets) {
    const geo = mergeGeometries(list, false)
    if (!geo) throw Error('Geometry join')
    const item = new T.Mesh(geo, mat)
    item.userData.keep = true
    root.add(item)
    for (const g of list) g.dispose()
  }
}

// A curved panel wrapped around the Y axis. Keep seams on the back of the figure.
function panel(
  base: Parent,
  col: string,
  fn: (a: number, t: number) => V,
  tint: Tint = 'soft',
  steps = 56,
  rows = 12,
) {
  const vertices: number[] = [],
    indices: number[] = []
  for (let i = 0; i <= rows; i++)
    for (let j = 0; j <= steps; j++) {
      vertices.push(...fn((j / steps - 0.5) * TAU, i / rows))
      const n = i * (steps + 1) + j
      if (i && j) indices.push(n - steps - 2, n - steps - 1, n, n - steps - 2, n, n - 1)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return mesh(base, g, col, tint)
}
const sin = Math.sin,
  cos = Math.cos,
  pi = Math.PI
function arc(
  base: Parent,
  color: string,
  at: (u: number) => V,
  r: number,
  kind: Tint = 'metal',
  steps = 22,
) {
  const pts: V[] = []
  for (let j = 0; j <= steps; j++) pts.push(at(j / steps))
  return line(base, color, pts, r, kind, steps)
}
// Paired ruyi curls on the forehead, jacket and cuffs.
function scroll(o: Parent, w: number, depth = 0) {
  for (const k of [-1, 1]) {
    const pts: V[] = [
      [0.02, 0.08, 0],
      [0.14, 0.24, 0],
      [0.29, 0.18, 0],
      [0.29, 0.07, 0],
      [0.21, 0.065, 0],
      [0.21, 0.12, 0],
      [0.25, 0.11, 0],
      [0.2, 0.01, 0],
      [0.12, 0.06, 0],
      [0.19, 0.17, 0],
      [0.42, 0.02, 0],
      [0.64, 0.06, 0],
      [0.83, -0.046, 0],
      [1, -0.081, 0],
    ]
    const coords = pts.map(([x, y]): V => [k * x * w, y * w, -depth * x * x])
    line(o, flare, coords, 0.036 * w, 'metal', 36)
  }
  ell(o, gold, 0, 0.17 * w, 0, 0.161 * w, 0.125 * w, 0.038 * w, 0, 'metal')
}
function embroidery(o: Parent, w: number, h: number, depth = 0) {
  for (const k of [-1, 1]) {
    const pts: V[] = [
      [0, -0.55, 0],
      [0.26, -0.34, 0],
      [0.79, -0.15, 0],
      [0.84, 0.14, 0],
      [0.63, 0.21, 0],
      [0.48, 0.08, 0],
      [0.62, 0, 0],
      [0.68, 0.06, 0],
    ]
    line(
      o,
      flare,
      pts.map(([x, y]): V => [k * x * w, y * h, -depth * x * x]),
      0.006,
      'metal',
      18,
    )
    line(
      o,
      gold,
      [
        [0, 0, 0],
        [0.24 * k * w, h * 0.24, 0],
        [0.57 * k * w, h * 0.38, -depth * 0.32],
        [0.67 * k * w, h * 0.61, -depth * 0.5],
      ],
      0.006,
      'metal',
    )
  }
}
function plush(o: Parent, curve: (t: number) => V, r: number, n: number) {
  arc(o, white, curve, r, 'matte', n)
  for (let j = 0; j < n; j++) {
    const p = curve((j + 0.5) / n),
      d = r * (0.99 + 0.115 * sin(j * 29))
    ell(o, j % 3 ? '#fff9f4' : '#fceeea', ...p, d, d, d, 0, 'matte', 8)
  }
}
function warmFace(head: Parent) {
  // The cheek contour widens just below eye level before curving under the chin.
  const c = document.createElement('canvas')
  c.width = 2048
  c.height = 1024
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#ffb9a4'
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.translate(1024, 512)
  ctx.scale(2048 / TAU, -1024 / 0.72)
  const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.73)
  light.addColorStop(0, '#ffcfb7')
  light.addColorStop(1, '#ffa788')
  ctx.fillStyle = light
  ctx.fillRect(-3.2, -0.36, 6.4, 0.72)
  for (const k of [-1, 1]) {
    ctx.save()
    ctx.translate(k * 0.7, -0.19)
    ctx.scale(0.355, 0.111)
    const bloom = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    bloom.addColorStop(0, '#ff7873cb')
    bloom.addColorStop(0.43, '#ff857bbf')
    bloom.addColorStop(1, '#fe726d00')
    ctx.fillStyle = bloom
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }
  // Smile, upper tooth line and tongue share a continuous surface.
  ctx.save()
  ctx.translate(0, -0.155)
  ctx.scale(0.00255, -0.001)
  const smile = new Path2D('M-98 2 Q0 6 98 2 C87 126 -87 126 -98 2Z')
  ctx.strokeStyle = '#c5514a'
  ctx.lineWidth = 5
  ctx.lineJoin = 'round'
  ctx.stroke(smile)
  const lip = ctx.createLinearGradient(0, 0, 0, 92)
  lip.addColorStop(0, '#470709')
  lip.addColorStop(1, '#a6171c')
  ctx.fillStyle = lip
  ctx.fill(smile)
  ctx.clip(smile)
  ctx.fillStyle = '#fb6e71'
  ctx.beginPath()
  ctx.ellipse(0, 86, 64, 38, 0, 0, TAU)
  ctx.fill()
  ctx.fillStyle = '#fff7ec'
  ctx.beginPath()
  ctx.ellipse(0, -2, 70, 21, 0, 0, TAU)
  ctx.fill()
  ctx.restore()
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  const curve = new T.CatmullRomCurve3(
    [
      [0.001, -0.36, 0.01],
      [0.185, -0.343, 0.188],
      [0.292, -0.304, 0.282],
      [0.355, -0.25, 0.335],
      [0.395, -0.171, 0.36],
      [0.398, -0.093, 0.367],
      [0.384, 0.048, 0.351],
      [0.351, 0.158, 0.326],
      [0.262, 0.24, 0.275],
      [0.001, 0.31, 0.01],
    ].map((p) => new V3(...p)),
  )
  const pos: number[] = [],
    uv: number[] = [],
    idx: number[] = []
  const cols = 88
  for (let i = 0; i <= 52; i++) {
    const { x, y, z } = curve.getPoint(i / 52)
    for (let j = 0; j <= cols; j++) {
      const a = TAU * (j / cols - 0.5),
        n = i * (cols + 1) + j
      pos.push(sin(a) * x, y, z * cos(a))
      uv.push(j / cols, y / 0.72 + 0.5)
      if (i && j) idx.push(n - cols - 2, n - cols - 1, n, n - cols - 2, n, n - 1)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  head.add(new T.Mesh(g, new T.MeshPhongMaterial({ map: tex, shininess: 18, specular: 0x100806 })))
  ell(head, '#fa957c', 0, -0.094, 0.359, 0.039, 0.026, 0.033, 0, 'soft', 28)
  for (const k of [-1, 1]) {
    const eye = group(head)
    eye.position.set(k * 0.161, -0.04, 0.33)
    eye.rotation.y = k * 0.38
    ell(eye, '#331919', 0, 0.006, 0, 0.093, 0.082, 0.022, 0, 'matte', 38)
    ell(eye, '#fff9f6', 0, -0.002, 0.007, 0.09, 0.077, 0.022, 0, 'soft', 38)
    ell(eye, '#371915', -0.012 * k, -0.006, 0.017, 0.065, 0.068, 0.022, 0, 'matte', 34)
    ell(eye, '#71321c', -0.012 * k, -0.018, 0.02, 0.059, 0.055, 0.02, 0, 'soft', 32)
    ell(eye, '#211416', -0.012 * k, 0.003, 0.027, 0.055, 0.052, 0.016, 0, 'glass', 34)
    for (let i = 0; i < 2; i++)
      ell(
        eye,
        '#fff',
        -0.012 * k + (i === 0 ? -0.033 : 0.031),
        i === 0 ? 0.027 : 0.025,
        0.043,
        0.011,
        0.011,
        0.004,
        0,
        'matte',
        14,
      )
    line(
      eye,
      ink,
      [
        [-0.037, 0.136, -0.023],
        [0, 0.148, -0.025],
        [0.037, 0.136, -0.024],
      ],
      0.014,
      'matte',
      15,
    )
    for (const x of [-0.037, 0.037])
      ell(eye, ink, x, 0.136, -0.024, 0.014, 0.014, 0.014, 0, 'matte')
    const ear = group(head)
    ear.position.set(k * 0.401, -0.108, -0.013)
    ear.rotation.y = k * 0.62
    ell(ear, skin, 0, 0, 0, 0.112, 0.119, 0.073, 0, 'soft', 32)
    ell(ear, '#e78672', 0.01 * k, 0.005, 0.05, 0.065, 0.075, 0.024, 0, 'matte', 28)
    ell(ear, skin, -0.034 * k, -0.015, 0.062, 0.039, 0.046, 0.017, 0, 'soft', 22)
    ell(head, ink, k * 0.363, 0.007, 0.12, 0.042, 0.106, 0.055, k * 0.092, 'matte', 24)
  }
  // Short hair wraps behind the ears. Keep the cheek free at profile.
  panel(
    head,
    ink,
    (a, t) => {
      const u = (a / pi) * 1.38 + pi,
        y = 0.096 - 0.416 * t,
        r = 1 - 0.28 * Math.pow(t, 6) - 0.19 * Math.pow(1 - t, 3)
      return [0.41 * r * sin(u), y + 0.021 * cos(u * 10) * t * t, 0.375 * r * cos(u) - 0.016]
    },
    'matte',
    48,
    12,
  )
  ell(head, ink, 0, -0.108, -0.145, 0.368, 0.232, 0.233, 0, 'matte', 42)
}

function makeHead(head: Parent) {
  warmFace(head)

  const seam = (a: number) => 0.014 + 0.137 * cos(a) + 0.021 * cos(a * 2)
  // Silk gathered into the knot, with a curved gold-edged brow band.
  panel(
    head,
    red2,
    (a, t) => {
      const f = (t * pi) / 2,
        gathering = (0.018 + 0.013 * cos(8 * a + 2 * t)) * Math.pow(1 - t, 2) * Math.abs(sin(a))
      const h = seam(a) + 0.062
      return [
        (0.439 + gathering * Math.min(1, t * 6)) * cos(f) * sin(a),
        h + (0.475 - h) * sin(f),
        (0.422 + gathering * Math.min(1, t * 6) + 0.014 * Math.max(0, -cos(a))) * cos(f) * cos(a) -
          0.017,
      ]
    },
    'soft',
    90,
    24,
  )
  for (const [dy, h, r, c] of [
    [0.032, 0.081, 0.454, gold],
    [0.001, 0.008, 0.455, flare],
    [0.072, 0.008, 0.455, flare],
  ] as const)
    panel(
      head,
      c,
      (a, t) => [
        r * sin(a),
        seam(a) + dy + h * (t - 0.5),
        (0.429 + 0.018 * Math.max(0, -cos(a))) * cos(a) - 0.013,
      ],
      'metal',
      88,
      3,
    )
  for (const k of [-1, 1]) {
    const pin = group(head)
    pin.position.set(k * 0.448, 0.017, 0)
    pin.rotation.y = k * 1.27
    ell(pin, gold, 0, 0, 0, 0.045, 0.046, 0.021, 0, 'metal', 24)
    ell(pin, flare, 0, 0, 0.01, 0.035, 0.035, 0.022, 0, 'metal')
    const curl = group(head)
    curl.position.set(k * 0.127, 0.198, 0.398)
    curl.rotation.y = k * 0.33
    line(
      curl,
      gold,
      [
        [-0.068 * k, 0.004, 0],
        [-0.02 * k, -0.013, 0],
        [0.035 * k, 0.013, 0],
        [0.064 * k, -0.008, 0],
        [0.05 * k, -0.03, 0],
        [0.022 * k, -0.025, 0],
        [0.029 * k, -0.011, 0],
      ],
      0.006,
      'metal',
      22,
    )
  }
  // Meet the hair without exposing the inside of the band in profile.
  panel(
    head,
    red,
    (a, t) => [
      (0.447 - 0.118 * t) * sin(a),
      seam(a) + 0.005 * t,
      (0.422 - 0.11 * t) * cos(a) - 0.013,
    ],
    'soft',
    70,
    3,
  )
  const crest = group(head)
  crest.position.set(0, 0.323, 0.372)
  crest.rotation.x = -0.62
  scroll(crest, 0.321, 0.125)
  const jewel = group(head)
  jewel.position.set(0, 0.247, 0.414)
  ell(jewel, gold, 0, 0, 0, 0.074, 0.074, 0.024, 0, 'metal', 36)
  ring(jewel, flare, 0, 0, 0.02, 0.064, 0.006)
  ell(jewel, '#015442', 0, 0, 0.017, 0.055, 0.055, 0.034, 0, 'glass', 38)
  ell(jewel, '#049965', 0, -0.012, 0.027, 0.046, 0.04, 0.022, 0, 'glass', 32)
  ell(jewel, '#003e31', -0.002, 0.013, 0.029, 0.045, 0.037, 0.022, 0, 'glass', 28)
  ell(jewel, '#fffefa', 0.021, 0.024, 0.051, 0.009, 0.011, 0.005, 0.47, 'glass')
  // Back ornament and the gathered ends of the headwrap.
  const back = group(head)
  back.position.set(0, 0, -0.002)
  back.rotation.y = pi
  const mark = group(back)
  mark.position.set(0, 0.148, 0.424)
  mark.rotation.x = -0.33
  scroll(mark, 0.239, 0.045)
  arc(
    back,
    gold,
    (u) => [
      0.4 * sin((u - 0.5) * 1.16),
      0.085 - 0.054 * (2 * u - 1) ** 2,
      0.451 * cos((u - 0.5) * 1.16),
    ],
    0.012,
  )
  for (const k of [-1, 1]) {
    const fold = group(back)
    fold.position.set(k * 0.186, -0.025, 0.365)
    fold.rotation.z = -k * 0.28
    ell(fold, red, k * 0.004, 0, -0.001, 0.218, 0.04, 0.047, 0, 'soft', 24)
    const loop = group(back)
    loop.position.set(k * 0.078, -0.008, 0.462)
    ell(loop, red2, k * 0.013, -0.011, 0, 0.096, 0.046, 0.043, k * 0.55, 'soft', 24)
    const tail = group(back)
    tail.position.set(k * 0.073, -0.067, 0.456)
    tail.rotation.z = k * 0.35
    shape(
      tail,
      red2,
      [
        [-0.265, 0.06, 0.026],
        [-0.22, 0.061, 0.029],
        [-0.09, 0.044, 0.035],
        [0, 0.048, 0.035],
        [0.025, 0.014, 0.01],
      ],
      'soft',
      22,
      0.06,
    )
    strip(tail, gold, -0.25, 0.061, 0.028, 0.018)
  }
  ell(back, red2, 0, -0.051, 0.464, 0.073, 0.08, 0.05, 0, 'soft', 24)
  ell(back, red, -0.022, -0.051, 0.499, 0.033, 0.079, 0.026, 0.27, 'soft', 24)
  ell(back, red2, 0.021, -0.051, 0.5, 0.033, 0.08, 0.027, -0.24, 'soft', 24)
  ell(head, red, 0.429, 0.004, -0.123, 0.106, 0.052, 0.044, 0.55)
  bake(head)
}
function train(t: Parent, k: number) {
  const pos = (a: number, u: number): V => {
    const w = 0.066 + 0.072 * u
    return [
      k * (0.152 + 0.149 * u) + w * sin(a),
      -0.413 * u + 0.024 * k * sin(a) * u,
      -0.028 * cos(a) - 0.056 * sin(u * pi) - 0.013 * cos(3 * a),
    ]
  }
  panel(t, red2, pos, 'soft', 28, 10)
  panel(
    t,
    gold,
    (a, u) => {
      const [x, y, z] = pos(a, 0.887 + u * 0.083)
      return [x, y, z * 1.035]
    },
    'metal',
    28,
    3,
  )
  bake(t)
}
function disc(o: Parent, r: number) {
  ell(o, gold, 0, 0, 0, r, r, 0.019, 0, 'metal', 28)
  ring(o, flare, 0, 0, 0.012, r * 0.93, 0.005)
  for (let i = 0; i < 9; i++) {
    const a = (TAU * i) / 9
    ell(o, flare, 0.61 * r * sin(a), 0.61 * r * cos(a), 0.018, 0.014, 0.015, 0.005, -a, 'metal', 12)
  }
  ell(o, gold, 0, 0, 0.02, r * 0.46, r * 0.46, 0.013, 0, 'metal')
}
function makeTorso(t: Parent) {
  shape(
    t,
    red,
    [
      [-0.14, 0.344, 0.237],
      [-0.097, 0.337, 0.234],
      [0.036, 0.264, 0.19],
      [0.12, 0.26, 0.197],
      [0.221, 0.268, 0.21],
      [0.314, 0.239, 0.188],
      [0.399, 0.172, 0.145],
      [0.464, 0.119, 0.117],
    ],
    'soft',
    48,
    0.008,
  )
  for (const k of [-1, 1]) {
    const q = group(t)
    q.rotation.y = k < 0 ? pi : 0
    plush(
      q,
      (u) => [
        0.322 * sin((u - 0.5) * pi),
        -0.134 + 0.012 * cos(4 * pi * u),
        0.229 * cos((u - 0.5) * pi),
      ],
      0.027,
      29,
    )
    arc(q, gold, (u) => [0.34 * sin((u - 0.5) * pi), -0.095, 0.244 * cos((u - 0.5) * pi)], 0.009)
    const tab = group(q)
    tab.position.set(0, 0, 0.255)
    shape(tab, gold, [
      [-0.201, 0.01, 0.013],
      [-0.147, 0.116, 0.016],
      [-0.125, 0.133, 0.019],
      [0.048, 0.091, 0.015, 0, -0.023],
    ])
    shape(tab, red, [
      [-0.184, 0.007, 0.011, 0, 0.011],
      [-0.129, 0.11, 0.014, 0, 0.012],
      [0.05, 0.076, 0.013, 0, -0.014],
    ])
    plush(
      tab,
      (u) => {
        const v = 2 * u - 1
        return [0.143 * v, -0.213 + 0.075 * Math.abs(v), 0.003]
      },
      0.021,
      19,
    )
    for (const f of [-1, 1])
      plush(tab, (u) => [f * (0.14 - 0.047 * u), -0.135 + 0.17 * u, 0.003 - 0.026 * u], 0.019, 9)
    const insignia = group(tab)
    insignia.position.set(0, -0.095, 0.035)
    embroidery(insignia, 0.077, 0.095, 0.004)
    const buckle = group(q)
    buckle.position.set(0, 0.061, 0.251)
    disc(buckle, 0.067)
  }
  for (const k of [-1, 1]) {
    const border: V[] = [
      [0, 0.31, 0.187],
      [0.055 * k, 0.323, 0.174],
      [0.117 * k, 0.353, 0.138],
      [0.18 * k, 0.386, 0.068],
      [0.166 * k, 0.406, -0.069],
      [0.092 * k, 0.41, -0.13],
      [0, 0.41, -0.148],
    ]
    line(t, gold, border, 0.032, 'metal')
    line(
      t,
      white,
      border.map(([x, y, z]) => [x, y + 0.017, z + 0.009] as V),
      0.026,
      'matte',
    )
    const flower = group(t)
    flower.position.set(k * 0.136, 0.25, 0.18)
    flower.rotation.y = k * 0.57
    for (let j = 0; j < 5; j++)
      ell(
        flower,
        gold,
        0.033 * sin((j * TAU) / 5),
        0.031 * cos((j * TAU) / 5),
        0,
        0.022,
        0.021,
        0.007,
        0,
        'metal',
        14,
      )
    ring(flower, flare, 0, 0, 0.009, 0.018, 0.003)
    line(
      flower,
      flare,
      [
        [0, -0.034, 0],
        [-0.024 * k, -0.064, 0.004],
        [0.019 * k, -0.082, 0],
        [0.028 * k, -0.052, 0.002],
        [0.005 * k, -0.053, 0.003],
        [0.027 * k, -0.092, 0],
        [-0.061 * k, -0.117, 0.002],
        [-0.102 * k, -0.147, 0],
      ],
      0.008,
      'metal',
      27,
    )
    const tassel = group(t)
    tassel.position.set(k * 0.19, 0.065, 0.15)
    tassel.rotation.z = k * 0.35
    ell(tassel, ruby, 0, -0.038, 0.008, 0.017, 0.073, 0.015)
    ell(tassel, gold, 0, -0.09, 0.012, 0.017, 0.018, 0.015, 0, 'metal')
    shape(
      tassel,
      flare,
      [
        [-0.15, 0.021, 0.011, 0, 0.033],
        [-0.143, 0.022, 0.014, 0, 0.032],
        [-0.096, 0.009, 0.008, 0, 0.014],
      ],
      'metal',
      20,
      0.12,
    )
  }
  ell(t, skin, 0, 0.403, 0.063, 0.129, 0.051, 0.098)
  const back = group(t)
  back.position.set(0, 0.225, -0.21)
  back.rotation.y = pi
  scroll(back, 0.129, 0.024)
  embroidery(back, 0.063, 0.11, 0.012)
  strip(t, ruby, 0.061, 0.277, 0.215, 0.085, 'soft')
  strip(t, gold, 0.061, 0.279, 0.219, 0.056)
  for (const y of [0.023, 0.099]) strip(t, flare, y, 0.28, 0.22, 0.013)
  for (const i of [-1, 1]) {
    line(
      t,
      gold,
      [
        [i * 0.026, 0.11, 0.194],
        [i * 0.026, 0.218, 0.204],
        [i * 0.026, 0.302, 0.184],
      ],
      0.026,
      'metal',
    )
    line(
      t,
      flare,
      [
        [i * 0.004, 0.105, 0.221],
        [i * 0.004, 0.216, 0.228],
        [i * 0.004, 0.31, 0.202],
      ],
      0.005,
      'metal',
    )
  }
  for (const y of [0.193, 0.307]) {
    const z = y > 0.25 ? 0.216 : 0.236
    ell(t, gold, 0, y, z, 0.066, 0.011, 0.012, 0, 'metal')
    for (const i of [-1, 0, 1]) ell(t, flare, i * 0.049, y, z, 0.017, 0.015, 0.015, 0, 'metal')
  }
  bake(t)
}

function makeArm(a: Parent, b: Parent, hand: Parent, k: number) {
  ell(a, red, 0, 0.13, 0, 0.125, 0.227, 0.123, 0, 'soft', 26)
  ell(a, red2, 0, 0.026, 0, 0.139, 0.122, 0.138, 0, 'soft', 24)
  strip(a, gold, 0.033, 0.141, 0.14, 0.019)
  plush(a, (u) => [0.128 * sin(u * TAU), 0.061, 0.128 * cos(u * TAU)], 0.024, 23)
  ell(a, red, 0, 0.29, 0, 0.107, 0.116, 0.11)
  for (const face of [-1, 1]) {
    const mot = group(a)
    mot.rotation.y = face < 0 ? pi : 0
    const curl = group(mot)
    curl.position.set(0, 0.173, 0.123)
    scroll(curl, 0.101, 0.045)
  }
  bake(a)
  shape(
    b,
    red2,
    [
      [-0.059, 0.071, 0.072],
      [0.015, 0.104, 0.105],
      [0.112, 0.125, 0.123],
      [0.19, 0.132, 0.128],
      [0.211, 0.13, 0.125],
      [0.242, 0.097, 0.099],
    ],
    'soft',
    26,
    0.009,
  )
  for (const pos of [0.161, 0.194]) strip(b, gold, pos, 0.134, 0.132, 0.013)
  arc(
    b,
    flare,
    (u) => [0.129 * sin(u * TAU), 0.127 + 0.025 * cos(8 * u * TAU), 0.127 * cos(u * TAU)],
    0.008,
    'metal',
    80,
  )
  plush(b, (u) => [0.111 * sin(u * TAU), 0.21, 0.11 * cos(u * TAU)], 0.033, 25)
  bake(b)
  ell(hand, skin, 0, 0, 0, 0.094, 0.094, 0.078, 0, 'soft', 28)
  for (let i = 0; i < 4; i++)
    ell(
      hand,
      skin,
      0,
      (i - 1.5) * 0.034,
      0.048,
      0.073 - Math.abs(i - 1.5) * 0.009,
      0.024,
      0.042,
      -k * 0.1,
      'soft',
      18,
    )
  ell(hand, skin, -k * 0.048, 0.028, 0.052, 0.034, 0.056, 0.036, -k * 0.72, 'soft', 22)
  bake(hand)
}
function makeLeg(upper: Parent, lower: Parent, shoe: Parent) {
  shape(
    upper,
    forest,
    [
      [-0.064, 0.104, 0.106],
      [0.065, 0.148, 0.142],
      [0.17, 0.16, 0.159],
      [0.269, 0.161, 0.157],
      [0.36, 0.148, 0.15],
      [0.435, 0.105, 0.105],
      [0.45, 0.035, 0.039],
    ],
    'soft',
    32,
    0.018,
  )
  ell(upper, forest, 0, 0.348, 0, 0.149, 0.151, 0.153, 0, 'soft', 28)
  bake(upper)
  shape(
    lower,
    forest,
    [
      [-0.08, 0.118, 0.116],
      [0.03, 0.152, 0.15],
      [0.119, 0.141, 0.147],
      [0.171, 0.13, 0.13],
      [0.233, 0.106, 0.104],
    ],
    'soft',
    36,
    0.044,
  )
  strip(lower, gold, 0.201, 0.124, 0.124, 0.023)
  ell(lower, red, 0, 0.284, 0, 0.109, 0.095, 0.108)
  plush(lower, (u) => [0.108 * sin(u * TAU), 0.236, 0.108 * cos(u * TAU)], 0.029, 21)
  bake(lower)
  shape(
    shoe,
    '#f1d5b4',
    [
      [-0.102, 0.132, 0.181, 0, 0.052],
      [-0.095, 0.145, 0.198, 0, 0.052],
      [-0.067, 0.145, 0.2, 0, 0.052],
    ],
    'matte',
    38,
  )
  shape(
    shoe,
    ink,
    [
      [-0.068, 0.145, 0.199, 0, 0.052],
      [-0.021, 0.145, 0.195, 0, 0.052],
      [0.023, 0.137, 0.18, 0, 0.042],
      [0.053, 0.121, 0.16, 0, 0.026],
      [0.065, 0.105, 0.12],
    ],
    'soft',
    36,
  )
  ell(shoe, red2, 0, 0.045, 0.028, 0.134, 0.069, 0.161, 0, 'soft', 30)
  arc(
    shoe,
    gold,
    (u) => [0.142 * sin(u * TAU), 0.036 - 0.018 * cos(u * TAU), 0.165 * cos(u * TAU) + 0.027],
    0.006,
  )
  ell(shoe, ink, 0, -0.027, 0.164, 0.135, 0.076, 0.096, 0, 'soft', 28)
  arc(
    shoe,
    flare,
    (u) => [0.145 * sin((u - 0.5) * pi), -0.037 + 0.106 * cos((u - 0.5) * pi), 0.159],
    0.008,
  )
  bake(shoe)
}
// Keep the trouser appliqué on the outside of the knee, even in a deep stance.
function makeCloud(knee: Parent, side: number) {
  ell(knee, forest, 0, 0, 0, 0.156, 0.158, 0.157, 0, 'soft', 24)
  for (const angle of [0.66, 2.48]) {
    const seam = group(knee)
    seam.rotation.y = side * angle
    for (const k of [-1, 1]) {
      const knots = [
        [0, -0.034],
        [0.03, -0.026],
        [0.062, -0.005],
        [0.083, -0.008],
        [0.106, 0.006],
        [0.105, 0.031],
        [0.081, 0.043],
        [0.061, 0.033],
        [0.066, 0.017],
        [0.078, 0.019],
      ]
      const coords = knots.map(([x, y]): V => [k * x, y, Math.sqrt(0.16 ** 2 - x * x - y * y)])
      line(seam, gold, coords, 0.008, 'metal', 20)
    }
    line(
      seam,
      flare,
      [
        [-0.014, 0.012, 0.159],
        [0.008, 0.009, 0.16],
        [0.027, 0.027, 0.156],
        [0.006, 0.052, 0.152],
        [-0.033, 0.045, 0.151],
        [-0.044, 0.015, 0.153],
        [-0.023, -0.013, 0.157],
        [0.011, -0.015, 0.16],
      ],
      0.008,
      'metal',
      18,
    )
  }
  bake(knee)
}
function makeClub(t: Parent) {
  shape(
    t,
    '#b86835',
    [
      [-0.195, 0.032, 0.032],
      [0.266, 0.032, 0.032],
    ],
    'soft',
    28,
  )
  for (const y of [-0.186, 0.263]) ell(t, '#bb6e3b', 0, y, 0, 0.05, 0.052, 0.05, 0, 'soft', 26)
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12
    arc(
      t,
      j % 2 ? '#a85b2d' : '#ca7f46',
      (u) => [
        0.0316 * sin(a + 0.02 * sin(u * 7)),
        -0.157 + u * 0.4,
        0.0316 * cos(a + 0.02 * sin(u * 7)),
      ],
      0.00085,
      'matte',
      6,
    )
  }
  bake(t)
}

export function xiaobang() {
  const root = new G(),
    head = group(root),
    torso = group(root)
  const parts: Piece = {}
  makeHead(head)
  makeTorso(torso)
  for (const s of sides) {
    for (const k of ['a', 'b', 'hand', 'club', 'leg', 'knee', 'lower', 'shoe', 'ribbon'])
      parts[k + s] = group(root)
    makeArm(parts['a' + s], parts['b' + s], parts['hand' + s], sign(s))
    makeLeg(parts['leg' + s], parts['lower' + s], parts['shoe' + s])
    makeCloud(parts['knee' + s], sign(s))
    makeClub(parts['club' + s])
    train(parts['ribbon' + s], sign(s))
  }
  const to = (o: T.Group, from: V, d: V, length: number) => {
    o.position.set(...from)
    const v = vec(minus(d, from))
    o.scale.y = v.length() / length
    o.quaternion.setFromUnitVectors(new V3(0, 1, 0), v.normalize())
  }
  const update = (pose: Pose, time: number, yaw = 0) => {
    const { m, p, center } = pose
    const breathe = 0.007 * Math.sin(time * 2.9),
      sway = Math.sin(time * 3.6),
      twist = rad(m.tilt)
    head.position.set(...plus(pose.head, [0, breathe + 0.042, 0.005]))
    head.rotation.set(
      0.013 + 0.011 * Math.sin(time * 3),
      twist * 0.54 + 0.045 * Math.sin(time * 1.6),
      -0.32 * twist + sway * 0.019,
      'YXZ',
    )
    torso.position.set(...center)
    torso.rotation.set(0.022, twist, -twist)
    torso.scale.y = 1 + breathe
    root.rotation.set(0, yaw, 0)
    for (const s of sides) {
      const k = sign(s),
        p0 = p[`s${s}`],
        p1 = p[`e${s}`],
        p2 = p[`w${s}`],
        h = p[`h${s}`],
        a = p[`a${s}`],
        knee = p[`k${s}`]
      to(parts['a' + s], p0, p1, 0.304)
      to(parts['b' + s], p1, p2, 0.284)
      const hand = parts['hand' + s]
      hand.position.set(...p2)
      const club = parts['club' + s]
      club.position.set(...plus(p2, [0, 0, 0.009]))
      club.rotation.set(
        0.19 + 0.085 * Math.sin(time * 2.6) + m[s][3] * 0.22,
        0.04 * k,
        rad(m[s][2] - 90) * k,
        'ZXY',
      )
      hand.quaternion.copy(club.quaternion)
      to(parts['leg' + s], h, knee, 0.359)
      parts['knee' + s].position.set(...knee)
      to(parts['lower' + s], knee, a, 0.352)
      const shoe = parts['shoe' + s]
      shoe.position.set(...a)
      shoe.rotation.set(Math.max(0, k * m.lift) * 0.21, k * 0.4, 0)
      const ribbon = parts['ribbon' + s]
      ribbon.position.copy(head.position)
      ribbon.quaternion.copy(head.quaternion)
      ribbon.translateY(-0.04)
      ribbon.translateZ(-0.256)
      ribbon.rotateZ(0.052 * sin(time * 3 + k * 0.65))
      ribbon.rotateX(0.025 + 0.06 * cos(time * 2.6 + k))
    }
  }
  const dispose = () => {
    root.traverse((a) => {
      if (a instanceof T.Mesh) {
        a.geometry.dispose()
        if (a.material?.map) {
          a.material.map.dispose()
          a.material.dispose()
        }
      }
    })
  }
  return { root, update, dispose }
}

export function xiaobangStage(canvas: HTMLCanvasElement, size = 800, high = false) {
  const gl = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: high,
  })
  gl.setSize(Math.round(size * 1.2), size, false)
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-1.416, 1.416, 2.16, -0.2, 0.05, 20)
  camera.position.set(0, 0.33, 7.6)
  camera.lookAt(0, 0, 0)
  const hemi = new T.HemisphereLight('#fff8f0', '#ebc3b6', 1.73)
  scene.add(hemi)
  const key = new T.DirectionalLight('#fff6e2', 1.68)
  key.position.set(-3, 6, 4)
  scene.add(key)
  const fill = new T.DirectionalLight('#f5e9dd', 0.59)
  fill.position.set(4, 1.5, 4)
  scene.add(fill)
  const rim = new T.DirectionalLight('#ffc57d', 1.72)
  rim.position.set(3.1, 2.7, -3)
  scene.add(rim)
  const body = xiaobang()
  scene.add(body.root)
  gl.setClearColor(0xfff2e1, 0)
  return {
    gl,
    body,
    draw(p: Pose, t: number, yaw = 0) {
      body.update(p, t, yaw)
      gl.render(scene, camera)
    },
    dispose() {
      body.dispose()
      gl.dispose()
      gl.forceContextLoss()
    },
  }
}
