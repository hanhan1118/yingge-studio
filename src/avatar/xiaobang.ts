/* Xiaobang, the Yingge penguin. Articulated geometry shared by the real-time
   player, consent-based retargeting and the offline sprite renderer. */
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { minus, plus, rad, sides, sign, type Pose, type V } from '../motion/dance.ts'

const TAU = 2 * Math.PI,
  G = T.Group,
  V3 = T.Vector3
const ink = '#22222d',
  red = '#bc171f',
  red2 = '#e43129',
  ruby = '#961722',
  sun = '#e2591a',
  cream = '#fff0d6',
  white = '#fff9ed',
  gold = '#cf8329',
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
    metal: make(35, 0xe3ab5b),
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
  let geo = new T.SphereGeometry(1, N, Math.max(8, Math.round(N * 0.64)))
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
  return mesh(base, new T.TubeGeometry(c, detail, r, 8, false), col, tint)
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

// Wrap the heart-shaped white mask and blush around the head. The beak,
// crown and eyes are real meshes and remain readable from the side.
function mask(head: Parent) {
  const c = document.createElement('canvas')
  c.width = 1536
  c.height = 768
  const ctx = c.getContext('2d')!
  ctx.translate(768, 384)
  ctx.scale(244.46, 244.46)
  ctx.fillStyle = '#22232c'
  ctx.fillRect(-4, -2, 8, 4)
  ctx.fillStyle = '#fff9ee'
  ctx.fill(
    new Path2D(
      'M0 -.135 C-.30 -.66 -1.06 -.45 -1.035 .065 C-1.52 .64 -.97 1.29 0 1.3 C.97 1.29 1.52 .64 1.035 .065 C1.06 -.45 .30 -.66 0 -.135 Z',
    ),
  )
  for (const k of [-1, 1]) {
    const blush = ctx.createRadialGradient(k * 0.667, 0.322, 0.01, k * 0.667, 0.322, 0.264)
    blush.addColorStop(0, '#fa938a')
    blush.addColorStop(0.6, '#ffad9cbd')
    blush.addColorStop(1, '#ffb8a500')
    ctx.fillStyle = blush
    ctx.fillRect(k * 0.667 - 0.28, 0.04, 0.56, 0.56)
  }
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  const geo = new T.SphereGeometry(1, 72, 44, -Math.PI / 2)
  geo.scale(0.435, 0.383, 0.38)
  const face = new T.Mesh(
    geo,
    new T.MeshPhongMaterial({ map: tex, shininess: 13, specular: 0x12121a }),
  )
  head.add(face)
}
function inscription(
  base: Parent,
  text: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  color: string,
) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '900 217px "Noto Serif CJK SC", "Songti SC", serif'
  ctx.scale(text.length === 1 ? 2 : 1, 1)
  ctx.fillText(text, text.length === 1 ? 128 : 256, 130)
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  const m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.2 }),
  )
  m.position.set(x, y, z)
  base.add(m)
}
function sparkle(b: Parent, x: number, y: number, z: number, r: number) {
  ell(b, '#ffffff', x, y, z, r, r, 0.006, 0, 'glass', 12)
  ell(b, '#ffe9ba', x + r * 2.2, y - r * 1.65, z, r * 0.45, r * 0.45, 0.006, 0, 'glass', 10)
}
function makeHead(head: Parent) {
  mask(head)
  // One glossy eye and the playful wink in Xiaobang's portrait.
  const eye = group(head)
  eye.position.set(-0.171, 0.009, 0.342)
  eye.rotation.y = -0.32
  ell(eye, '#341c21', 0, 0, 0, 0.077, 0.098, 0.029, 0, 'glass', 32)
  ell(eye, '#a4582f', 0, -0.008, 0.011, 0.067, 0.081, 0.025, 0, 'glass', 28)
  ell(eye, '#1a1019', 0.002, 0.008, 0.018, 0.061, 0.074, 0.024, 0, 'glass', 30)
  sparkle(eye, -0.02, 0.038, 0.044, 0.018)
  line(
    eye,
    ink,
    [
      [-0.079, 0.036, 0],
      [-0.046, 0.092, -0.004],
      [0.014, 0.102, 0],
      [0.065, 0.063, 0.003],
    ],
    0.009,
    'matte',
  )
  line(
    head,
    ink,
    [
      [0.103, -0.009, 0.375],
      [0.158, 0.022, 0.363],
      [0.204, 0.014, 0.343],
      [0.246, -0.022, 0.311],
    ],
    0.014,
    'matte',
  )
  line(
    head,
    ink,
    [
      [0.127, 0.061, 0.358],
      [0.179, 0.078, 0.342],
      [0.221, 0.062, 0.321],
    ],
    0.01,
    'matte',
  )
  // Upper bill, lower bill and tongue, inset around a smiling opening.
  ell(head, '#f47217', 0, -0.111, 0.392, 0.106, 0.069, 0.083, 0, 'soft', 32)
  ell(head, '#772019', 0, -0.098, 0.434, 0.094, 0.058, 0.052, 0, 'matte', 32)
  ell(head, '#ff8174', 0, -0.122, 0.475, 0.058, 0.022, 0.015, 0, 'soft', 24)
  shape(
    head,
    '#ff8c19',
    [
      [-0.086, 0.108, 0.053, 0, 0.417],
      [-0.078, 0.12, 0.079, 0, 0.427],
      [-0.051, 0.105, 0.077, 0, 0.422],
      [-0.013, 0.063, 0.054, 0, 0.399],
      [0.001, 0.019, 0.018, 0, 0.382],
    ],
    'soft',
    36,
  )
  // Opera crown, brocade rim and pearl drops.
  shape(
    head,
    ink,
    [
      [0.178, 0.392, 0.36],
      [0.257, 0.375, 0.339],
      [0.391, 0.272, 0.246],
      [0.503, 0.135, 0.113],
      [0.531, 0.048, 0.055],
    ],
    'matte',
    44,
  )
  for (let j = 0; j < 3; j++) {
    const pts: V[] = []
    for (let i = 0; i <= 24; i++) {
      const a = (i - 12) * 0.142
      pts.push([
        (0.423 - j * 0.009) * Math.sin(a),
        0.136 + 0.102 * Math.cos(a) + j * 0.032,
        (0.36 - j * 0.017) * Math.cos(a),
      ])
    }
    line(head, j === 1 ? ruby : gold, pts, j === 1 ? 0.03 : 0.012, j === 1 ? 'soft' : 'metal', 40)
  }
  for (let i = -12; i <= 12; i++) {
    const a = i * 0.125
    ell(
      head,
      cream,
      0.421 * Math.sin(a),
      0.15 + 0.107 * Math.cos(a),
      0.375 * Math.cos(a),
      0.0125,
      0.014,
      0.013,
      0,
      'metal',
      9,
    )
  }
  for (let i = -6; i <= 6; i++) {
    const a = i * 0.24
    const petal = group(head)
    petal.position.set(0.39 * Math.sin(a), 0.223 + 0.1 * Math.cos(a), 0.323 * Math.cos(a))
    petal.rotation.y = a
    ell(petal, flare, 0, 0, 0, 0.047, 0.06, 0.013, 0, 'metal', 14)
    ell(petal, red, 0, 0.002, 0.011, 0.039, 0.051, 0.011, 0, 'soft', 14)
    ell(petal, cream, 0, 0.01, 0.022, 0.018, 0.026, 0.009, 0, 'metal', 10)
  }
  for (const f of [-1, 1]) {
    const side = group(head)
    side.position.set(0.409 * f, 0.132, 0.072)
    side.rotation.y = f * 0.63
    charm(side, 0, 0, 0, 0.081)
    for (let i = 0; i < 5; i++) {
      const a = (i + 0.7) * 0.27
      const p: V = [f * 0.44 * Math.sin(a), 0.151 + 0.374 * Math.cos(a), 0.19 - 0.107 * Math.sin(a)]
      const r = i % 2 ? 0.037 : 0.059
      line(head, gold, [[p[0] * 0.72, p[1] - 0.079, p[2] - 0.025], p], 0.009, 'metal', 4)
      ell(head, i % 2 ? white : '#d81024', ...p, r, r, r, 0, 'matte', 16)
      ell(head, cream, p[0] * 0.94, p[1] - 0.075, p[2] + 0.054, 0.023, 0.023, 0.023, 0, 'metal', 10)
    }
  }
  ell(head, '#de1b27', 0, 0.564, 0.143, 0.078, 0.077, 0.075, 0, 'matte', 24)
  for (let i = 0; i < 18; i++) {
    const a = (i * TAU) / 18
    ell(
      head,
      white,
      0.103 * Math.sin(a),
      0.433 + 0.103 * Math.cos(a),
      0.229,
      0.012,
      0.026,
      0.014,
      -a,
      'soft',
      10,
    )
  }
  ell(head, ink, 0, 0.43, 0.254, 0.098, 0.098, 0.032, 0, 'metal')
  ell(head, '#ffc761', 0, 0.43, 0.277, 0.084, 0.084, 0.015, 0, 'metal', 36)
  ring(head, flare, 0, 0.43, 0.282, 0.084, 0.008)
  inscription(head, '英', 0, 0.43, 0.296, 0.155, 0.155, ink)
  bake(head)
}
function makeTorso(t: Parent) {
  shape(
    t,
    ink,
    [
      [-0.167, 0.284, 0.193],
      [-0.045, 0.242, 0.172],
      [0.092, 0.205, 0.17],
      [0.245, 0.236, 0.201],
      [0.337, 0.205, 0.16],
      [0.407, 0.112, 0.113],
    ],
    'soft',
    42,
    0.012,
  )
  for (const f of [-1, 1]) {
    const collar: V[] = [
      [f * 0.105, 0.39, 0.083],
      [f * 0.134, 0.329, 0.134],
      [f * 0.045, 0.259, 0.199],
      [-f * 0.098, 0.174, 0.179],
      [-f * 0.181, 0.115, 0.112],
    ]
    line(t, gold, collar, 0.04, 'metal')
    line(
      t,
      red,
      collar.map(([x, y, z]) => [x, y, z + 0.011]),
      0.033,
      'soft',
    )
    for (let i = 0; i < 3; i++) {
      const x = f * (0.106 + 0.035 * i),
        y = 0.223 - 0.029 * i,
        z = 0.19 - 0.022 * i
      line(
        t,
        flare,
        [
          [x - 0.023 * f, y - 0.019, z],
          [x, y, z + 0.002],
          [x + 0.01 * f, y + 0.017, z - 0.012],
          [x - 0.004 * f, y + 0.03, z],
        ],
        0.005,
        'metal',
        8,
      )
    }
  }
  strip(t, ruby, 0.063, 0.237, 0.202, 0.089, 'soft')
  for (const y of [0.018, 0.103, -0.169])
    strip(t, gold, y, y < 0 ? 0.29 : 0.24, y < 0 ? 0.201 : 0.203, 0.014)
  for (let i = -5; i <= 5; i++) {
    const a = i * 0.249
    ell(
      t,
      flare,
      0.237 * Math.sin(a),
      0.061,
      0.203 * Math.cos(a),
      0.012,
      0.024,
      0.009,
      0.68,
      'metal',
      8,
    )
  }
  for (const f of [-1, 1]) {
    const cloth = group(t)
    cloth.position.set(f * 0.142, -0.078, 0.153)
    cloth.rotation.z = 0.21 * f
    charm(cloth, 0, 0.002, 0.011, 0.062)
    for (let i = -3; i <= 3; i++) {
      ell(cloth, red2, 0.019 * i, -0.111, 0.023, 0.012, 0.047, 0.013, 0, 'matte', 8)
    }
  }
  const tag = group(t)
  tag.position.set(0.018, -0.055, 0.232)
  tag.rotation.z = 0.09
  ring(tag, gold, 0, 0.092, 0, 0.023, 0.007)
  mesh(tag, new T.BoxGeometry(0.18, 0.152, 0.025), gold, 'metal')
  mesh(tag, new T.BoxGeometry(0.156, 0.13, 0.029), red, 'soft')
  inscription(tag, '小棒', 0, 0, 0.017, 0.156, 0.083, '#2c1212')
  bake(t)
}
function makeArm(a: Parent, b: Parent, hand: Parent) {
  ell(a, ink, 0, 0.117, 0, 0.109, 0.196, 0.116, 0, 'soft', 24)
  strip(a, ruby, 0.104, 0.115, 0.119, 0.066, 'soft')
  for (const h of [0.069, 0.139]) strip(a, gold, h, 0.118, 0.121, 0.012)
  ell(a, ink, 0, 0.27, 0, 0.085, 0.096, 0.088)
  bake(a)
  ell(b, ink, 0, 0.118, 0, 0.091, 0.181, 0.094)
  strip(b, red, 0.207, 0.095, 0.097, 0.084, 'soft')
  for (const h of [0.167, 0.246]) strip(b, flare, h, 0.098, 0.1, 0.013)
  strip(b, gold, 0.206, 0.097, 0.099, 0.009)
  bake(b)
  ell(hand, ink, 0, 0, 0, 0.091, 0.082, 0.081)
  for (let i = -1; i <= 1; i++)
    ell(hand, '#31313f', i * 0.042, 0, 0.058, 0.033, 0.046, 0.033, -i * 0.18)
  ell(hand, ink, -0.052, -0.015, 0.066, 0.035, 0.051, 0.035, 0.6)
  bake(hand)
}
function makeLeg(upper: Parent, lower: Parent, shoe: Parent) {
  ell(upper, ink, 0, 0.18, 0, 0.129, 0.237, 0.13, 0, 'soft', 26)
  ell(upper, ink, 0, 0.331, 0, 0.104, 0.11, 0.113)
  bake(upper)
  ell(lower, ink, 0, 0.123, 0, 0.108, 0.182, 0.114)
  strip(lower, ink, 0.249, 0.1, 0.098, 0.144, 'soft')
  strip(lower, ruby, 0.261, 0.107, 0.106, 0.043, 'soft')
  strip(lower, gold, 0.284, 0.107, 0.106, 0.012)
  bake(lower)
  ell(shoe, '#db5b12', 0, -0.027, 0.051, 0.141, 0.078, 0.184, 0, 'soft', 28)
  for (let i = -1; i <= 1; i++)
    ell(
      shoe,
      '#ff861b',
      i * 0.079,
      -0.018,
      0.14 - Math.abs(i) * 0.018,
      0.067,
      0.069,
      0.115,
      0,
      'soft',
      20,
    )
  ell(shoe, '#402023', 0, -0.083, 0.073, 0.14, 0.022, 0.183, 0, 'matte', 22)
  bake(shoe)
}
function makeClub(t: Parent) {
  shape(
    t,
    '#c62b1c',
    [
      [-0.169, 0.032, 0.032],
      [-0.16, 0.039, 0.039],
      [0.478, 0.039, 0.039],
      [0.49, 0.035, 0.035],
    ],
    'soft',
    22,
  )
  for (const y of [-0.16, -0.108, -0.082, -0.056, 0.129, 0.359, 0.386, 0.413, 0.469]) {
    strip(t, flare, y, 0.041, 0.041, y === 0.469 ? 0.057 : y === -0.16 ? 0.033 : 0.012)
  }
  bake(t)
}
function sash(t: Parent, sgn: number, second = false) {
  const z = second ? -0.08 : 0,
    h = second ? 0.078 : 0
  const steps = 22,
    points: number[] = [],
    idx: number[] = []
  for (let i = 0; i <= steps; i++) {
    const u = i / steps
    for (let j = 0; j < 3; j++) {
      const width = (j - 1) * (0.048 - 0.009 * u + 0.005 * Math.sin(5 * u)),
        tip = i === steps && j === 1 ? -0.044 : 0
      const p = [
        sgn * (0.62 * u + tip),
        width - 0.217 * u + 0.103 * Math.sin(7 * u) + h * u,
        z - 0.145 * u + 0.052 * Math.sin(10 * u) + j * 0.009,
      ]
      points.push(...p)
      const a = i * 3 + j
      if (i && j) idx.push(a - 4, a - 3, a, a, a - 1, a - 4)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  mesh(t, geo, second ? ruby : red2, 'soft')
  const st: V[] = []
  for (let i = 0; i <= steps; i += 2)
    st.push([points[i * 9], points[i * 9 + 1] + 0.01, points[i * 9 + 2] + 0.005])
  line(t, gold, st, 0.005, 'metal', 24)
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
    for (const k of ['a', 'b', 'hand', 'club', 'leg', 'lower', 'shoe', 'ribbon'])
      parts[k + s] = group(root)
    makeArm(parts['a' + s], parts['b' + s], parts['hand' + s])
    makeLeg(parts['leg' + s], parts['lower' + s], parts['shoe' + s])
    makeClub(parts['club' + s])
    sash(parts['ribbon' + s], sign(s), s === 'R')
    parts['ribbon' + s].scale.setScalar(s === 'R' ? 0.58 : 0.64)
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
      0.052 + 0.025 * Math.sin(time * 3),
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
      hand.rotation.z = -k * 0.18
      const club = parts['club' + s]
      club.position.set(...plus(p2, [0, 0, 0.009]))
      club.rotation.set(
        0.19 + 0.085 * Math.sin(time * 2.6) + m[s][3] * 0.22,
        0.04 * k,
        rad(m[s][2] - 90) * k,
        'ZXY',
      )
      to(parts['leg' + s], h, knee, 0.359)
      to(parts['lower' + s], knee, a, 0.352)
      const shoe = parts['shoe' + s]
      shoe.position.set(...a)
      shoe.rotation.set(Math.max(0, k * m.lift) * 0.21, k * 0.4, 0)
      const ribbon = parts['ribbon' + s]
      ribbon.position.set(...plus(center, [k * 0.145, 0.045, -0.07]))
      ribbon.rotation.set(
        -0.4,
        -k * 0.45,
        k * (0.24 + 0.091 * Math.sin(time * 3.5 + k * 0.4) - twist),
      )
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
  camera.position.set(0, 0.47, 7.6)
  camera.lookAt(0, 0, 0)
  const hemi = new T.HemisphereLight('#fff8f0', '#ebc3b6', 1.68)
  scene.add(hemi)
  const key = new T.DirectionalLight('#fff6e2', 1.91)
  key.position.set(-3, 6, 4)
  scene.add(key)
  const fill = new T.DirectionalLight('#f5e9dd', 0.59)
  fill.position.set(4, 1.5, 4)
  scene.add(fill)
  const rim = new T.DirectionalLight('#ffc57d', 2.53)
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
