/* A-Chui, an original articulated tiger. All meshes, insignia and face paint are
   procedural. The rig is shared with the slow-motion player and teacher mode. */
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { minus, plus, rad, sides, sign, type Pose, type V } from '../motion/dance.ts'

const TAU = 2 * Math.PI,
  G = T.Group,
  V3 = T.Vector3
const dark = '#241c26',
  ink = '#221a24',
  navy = '#13303a',
  jade = '#005c58',
  red = '#c32016',
  red2 = '#f0381d',
  ruby = '#941315',
  sun = '#ffad20',
  honey = '#f68a22',
  cream = '#fff1ce',
  white = '#fff9e9',
  gold = '#e99b23',
  flare = '#ffcf48',
  brown = '#722e18',
  black = '#211923'
type Parent = T.Object3D
type Tint = 'soft' | 'metal' | 'glass' | 'matte'
type Piece = Record<string, T.Group>
const vec = (v: V) => new V3(...v)
function group(base: Parent) {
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

function ell(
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

function line(base: Parent, col: string, points: V[], r: number, tint: Tint = 'soft', detail = 14) {
  const c = new T.CatmullRomCurve3(points.map(vec))
  return mesh(base, new T.TubeGeometry(c, detail, r, 8, false), col, tint)
}

function ring(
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

function charm(base: Parent, x: number, y: number, z: number, r: number) {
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

function bake(root: Parent) {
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

function facePaint() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const c = canvas.getContext('2d')!
  c.translate(512, 512)
  c.scale(5.12, -5.12)
  const path = (p: string, color: string | CanvasGradient) => {
    c.fillStyle = color
    c.fill(new Path2D(p))
  }
  const orb = (
    x: number,
    y: number,
    a: number,
    b: number,
    color: string | CanvasGradient,
    r = 0,
  ) => {
    c.beginPath()
    c.ellipse(x, y, a, b, r, 0, TAU)
    c.fillStyle = color
    c.fill()
  }
  const fur = c.createLinearGradient(0, 68, 0, -80)
  fur.addColorStop(0, '#e36d18')
  fur.addColorStop(0.34, '#ffac2a')
  fur.addColorStop(0.71, '#ffb532')
  fur.addColorStop(1, '#ffe392')
  c.fillStyle = fur
  c.fillRect(-100, -100, 200, 200)
  const half = () => {
    path('M -1 -21 Q 33 -18 48 -31 Q 69 -39 94 -28 L 100 -84 L 14 -108 L -1 -97Z', '#fff5db')
    path('M 99 37 Q 83 46 69 30 Q 86 33 99 20Z', dark)
    path('M 100 11 Q 84 14 71 2 Q 86 5 100 -5Z', dark)
    path('M 99 -9 Q 86 -8 66 -16 Q 87 -16 96 -25Z', dark)
    path('M 3 39 Q 34 37 72 56 Q 52 31 16 29Z', '#a83217')
    path(
      'M 8 35 Q 39 65 75 53 L 64 38 Q 83 41 82 58 Q 94 21 63 16 L 72 26 Q 56 4 33 8 L 13 16Z',
      cream,
    )
    path('M 27 -27 Q 53 -43 78 -22 Q 76 -45 54 -47 Q 44 -44 27 -27', '#cc2e16')
    path('M 40 -35 Q 58 -62 77 -43 Q 75 -60 57 -58 Q 49 -54 40 -35', '#e63e20')
    path('M 13 0 Q 15 27 51 19 Q 65 16 73 28 Q 68 10 62 6 Q 65 -23 38 -27 Q 10 -27 13 0', dark)
    orb(37, -4, 22.2, 19.3, white, 0.21)
    orb(33, -4, 18.5, 20.7, '#4e2517', 0.07)
    orb(33, -5, 16.6, 19, '#b85912')
    orb(32, -2, 15.7, 17.4, '#1c1115')
    orb(29, 4, 5.2, 5.1, 'white')
    orb(41, -11, 2.05, 1.8, '#ffedb0')
    path('M 6 25 Q 13 11 27 10 Q 61 13 79 39 Q 70 32 59 34 C 39 36 22 17 6 25', dark)
    path('M 9 26 Q 18 21 35 33 Q 53 45 66 40 Q 44 34 31 23 Q 16 15 9 26', '#db3313')
    path('M 41 43 Q 57 54 74 51 Q 55 49 51 42Z', dark)
    path('M 4 39 L 20 53 L 31 54 L 20 42Z', dark)
    path('M 54 -27 Q 64 -30 66 -25 Q 62 -34 54 -27', white)
  }
  half()
  c.save()
  c.scale(-1, 1)
  half()
  c.restore()
  path('M -19 51 L -5 47 L 0 20 L 6 47 L 19 51 L 0 57Z', ink)
  path('M -20 40 Q 0 33 20 40 Q 0 28 -20 40', ink)
  path('M 0 14 Q -14 6 0 -12 Q 14 6 0 14', '#c62b12')
  orb(0, 2, 2.2, 5, flare)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}

function makeHead(head: Parent) {
  const geo = new T.SphereGeometry(1, 64, 44)
  const p = geo.attributes.position,
    uv = geo.attributes.uv
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    const width = 1 + Math.max(0, -y) * 0.14
    uv.setXY(i, z > -0.03 ? x * 0.5 + 0.5 : Math.sign(x) * 0.498 + 0.5, y * 0.5 + 0.5)
    p.setXYZ(i, x * 0.378 * width, y * 0.342, z * 0.322 * (1 - 0.1 * y))
  }
  geo.computeVertexNormals()
  const face = new T.Mesh(
    geo,
    new T.MeshPhongMaterial({ map: facePaint(), shininess: 24, specular: 0x15110c }),
  )
  head.add(face)
  // Thick ears, soft cheek tufts and the open smiling muzzle.
  for (let f of [-1, 1]) {
    ell(head, ink, 0.306 * f, 0.198, -0.018, 0.127, 0.124, 0.081, -0.35 * f)
    ell(head, honey, 0.306 * f, 0.197, 0.018, 0.108, 0.105, 0.071, -0.35 * f)
    ell(head, '#702625', 0.309 * f, 0.206, 0.056, 0.084, 0.078, 0.045, -0.3 * f)
    ell(head, '#f37a51', 0.318 * f, 0.197, 0.065, 0.068, 0.056, 0.044, -0.38 * f)
    ell(head, cream, 0.357 * f, 0.234, 0.102, 0.014, 0.019, 0.006)
    ell(head, cream, 0.311 * f, -0.146, 0.038, 0.082, 0.054, 0.098, -0.5 * f)
    ell(head, cream, 0.29 * f, -0.181, 0.027, 0.059, 0.044, 0.083, -0.08 * f)
    ell(head, gold, f * 0.376, 0.103, 0.047, 0.028, 0.028, 0.029, 0, 'metal')
    ring(head, gold, 0.381 * f, 0.079, 0.058, 0.027, 0.008)
  }
  ell(head, '#5a1b1d', 0, -0.188, 0.271, 0.098, 0.081, 0.031)
  ell(head, '#f46b5a', 0, -0.224, 0.299, 0.057, 0.026, 0.011)
  for (let f of [-1, 1]) {
    ell(head, white, 0.059 * f, -0.187, 0.304, 0.014, 0.024, 0.013)
    ell(head, cream, 0.073 * f, -0.139, 0.294, 0.104, 0.071, 0.052, 0.13 * f, 'soft', 28)
    for (let [x, y] of [
      [0.081, -0.14],
      [0.117, -0.128],
      [0.115, -0.156],
    ])
      ell(head, '#b26029', f * x, y, 0.346 - (x - 0.08) * 0.2, 0.006, 0.005, 0.004)
  }
  ell(head, '#36181b', 0, -0.104, 0.35, 0.056, 0.031, 0.024)
  ell(head, '#24161a', 0, -0.12, 0.35, 0.036, 0.024, 0.023)
  ell(head, '#92664a', -0.015, -0.094, 0.373, 0.013, 0.005, 0.003)
  // Curved headband and a brocade crest with gold piping.
  shape(
    head,
    red,
    [
      [0.139, 0.352, 0.294],
      [0.158, 0.36, 0.296],
      [0.198, 0.326, 0.274],
      [0.235, 0.305, 0.243],
      [0.249, 0.277, 0.222],
    ],
    'soft',
    52,
  )
  strip(head, gold, 0.152, 0.361, 0.299, 0.012)
  strip(head, flare, 0.226, 0.314, 0.251, 0.011)
  for (let f of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const x = 0.118 + j * 0.042,
        z = 0.295 * Math.sqrt(1 - (x / 0.352) ** 2)
      ell(
        head,
        j === 2 ? flare : gold,
        x * f,
        0.183,
        z - 0.001,
        0.01,
        0.014,
        0.012,
        Math.PI / 4,
        'metal',
        10,
      )
    }
    line(
      head,
      gold,
      [
        [f * 0.017, 0.171, 0.307],
        [f * 0.093, 0.194, 0.288],
        [f * 0.149, 0.238, 0.236],
        [f * 0.224, 0.245, 0.19],
        [f * 0.254, 0.28, 0.112],
      ],
      0.013,
      'metal',
    )
    ell(head, ruby, 0.155 * f, 0.248, 0.148, 0.138, 0.046, 0.051, 0.44 * f)
    ell(head, red2, 0.16 * f, 0.266, 0.145, 0.13, 0.036, 0.049, 0.45 * f)
    ell(head, red, 0.248 * f, 0.284, 0.15, 0.045, 0.048, 0.054)
    ell(head, red2, 0.252 * f, 0.297, 0.16, 0.035, 0.037, 0.049)
  }
  ell(head, ink, 0, 0.28, 0.055, 0.219, 0.122, 0.189)
  strip(head, gold, 0.328, 0.191, 0.165, 0.019)
  charm(head, 0, 0.202, 0.29, 0.081)
  ell(head, '#b5190c', 0, 0.359, 0.167, 0.085, 0.082, 0.085)
  ell(head, red2, 0, 0.375, 0.17, 0.076, 0.068, 0.081)
  ell(head, '#ff5e25', -0.024, 0.405, 0.221, 0.021, 0.014, 0.019)
  bake(head)
}

function makeTorso(t: Parent) {
  // The coat is fitted over the hips, with a wrapped collar, a sash and fabric knot buttons.
  shape(
    t,
    navy,
    [
      [-0.075, 0.193, 0.158],
      [0.012, 0.205, 0.164],
      [0.08, 0.194, 0.147],
      [0.18, 0.208, 0.151],
      [0.27, 0.235, 0.156],
      [0.341, 0.245, 0.159],
      [0.389, 0.216, 0.137],
      [0.423, 0.122, 0.132],
    ],
    'matte',
    40,
  )
  for (const f of [-1, 1]) {
    const band = group(t)
    band.rotation.z = -f * 0.21
    ell(band, red, 0.15 * f, 0.193, 0.036, 0.076, 0.181, 0.119, 0, 'matte')
    line(
      t,
      flare,
      [
        [f * 0.22, 0.327, 0.104],
        [f * 0.169, 0.286, 0.12],
        [f * 0.126, 0.2, 0.132],
        [f * 0.159, 0.095, 0.105],
      ],
      0.012,
      'metal',
    )
    line(
      t,
      '#40958b',
      [
        [f * 0.194, 0.305, 0.091],
        [f * 0.138, 0.265, 0.115],
        [f * 0.109, 0.2, 0.14],
        [f * 0.133, 0.102, 0.134],
      ],
      0.009,
    )
    line(
      t,
      red,
      [
        [f * 0.198, 0.346, 0.08],
        [f * 0.091, 0.296, 0.159],
        [0, 0.252, 0.158],
      ],
      0.028,
    )
    line(
      t,
      gold,
      [
        [f * 0.17, 0.35, 0.134],
        [f * 0.088, 0.316, 0.175],
        [0, 0.274, 0.175],
      ],
      0.006,
      'metal',
    )
    for (let j = 0; j < 3; j++) {
      let y = 0.175 + 0.04 * j
      line(
        t,
        gold,
        [
          [0, y, 0.159],
          [0.045 * f, y, 0.153],
          [0.065 * f, y + 0.006, 0.151],
        ],
        0.006,
        'metal',
        5,
      )
      ell(t, sun, 0.057 * f, y, 0.153, 0.012, 0.012, 0.014, 0, 'metal', 10)
    }
  }
  strip(t, ruby, 0.37, 0.258, 0.203, 0.066, 'soft')
  strip(t, red2, 0.388, 0.245, 0.207, 0.052, 'soft')
  strip(t, gold, 0.365, 0.258, 0.211, 0.009)
  shape(
    t,
    '#11454c',
    [
      [-0.095, 0.214, 0.19],
      [0.012, 0.208, 0.173],
      [0.075, 0.194, 0.167],
    ],
    'soft',
    32,
    0.028,
  )
  strip(t, gold, -0.08, 0.225, 0.195, 0.017)
  strip(t, red, 0.049, 0.226, 0.194, 0.112, 'soft')
  strip(t, red2, 0.066, 0.231, 0.199, 0.044, 'soft')
  strip(t, gold, 0.118, 0.218, 0.166, 0.011)
  strip(t, gold, 0.002, 0.226, 0.197, 0.012)
  for (let f of [-1, 1]) {
    const panel = group(t)
    panel.position.set(0.089 * f, 0.008, 0.172)
    panel.rotation.z = f * 0.32
    panel.rotation.x = -0.35
    shape(
      panel,
      ruby,
      [
        [-0.197, 0.056, 0.012],
        [-0.146, 0.068, 0.015],
        [-0.009, 0.055, 0.023],
      ],
      'soft',
      24,
    )
    strip(panel, flare, -0.16, 0.068, 0.023, 0.017)
    line(
      panel,
      gold,
      [
        [0, -0.06, 0.018],
        [-0.027, -0.089, 0.024],
        [0, -0.128, 0.02],
        [0.027, -0.089, 0.02],
        [0, -0.06, 0.018],
      ],
      0.005,
      'metal',
    )
    ell(panel, red2, 0, -0.095, 0.02, 0.012, 0.017, 0.009)
    ell(t, gold, 0.143 * f, 0.034, 0.161, 0.016, 0.016, 0.016, 0, 'metal')
  }
  charm(t, 0, 0.048, 0.201, 0.084)
  bake(t)
}

function makeArm(a: Parent, b: Parent, hand: Parent) {
  ell(a, red, 0.0, 0.075, 0, 0.109, 0.117, 0.113)
  shape(
    a,
    red2,
    [
      [0, 0.072, 0.083],
      [0.061, 0.12, 0.123],
      [0.143, 0.114, 0.11],
      [0.176, 0.098, 0.099],
    ],
    'soft',
    40,
    0.03,
  )
  strip(a, ink, 0.158, 0.118, 0.117, 0.044, 'matte')
  strip(a, flare, 0.135, 0.12, 0.119, 0.01)
  strip(a, gold, 0.178, 0.112, 0.112, 0.014)
  shape(
    a,
    honey,
    [
      [0.16, 0.073, 0.072],
      [0.215, 0.074, 0.074],
      [0.302, 0.062, 0.065],
    ],
    'soft',
    24,
  )
  strip(a, brown, 0.23, 0.076, 0.076, 0.017, 'matte')
  ell(a, honey, 0, 0.296, 0, 0.066, 0.068, 0.068)
  bake(a)
  shape(b, honey, [
    [-0.023, 0.051, 0.054],
    [0.029, 0.07, 0.068],
    [0.11, 0.071, 0.072],
    [0.23, 0.065, 0.064],
    [0.287, 0.06, 0.067],
  ])
  strip(b, brown, 0.056, 0.073, 0.073, 0.016, 'matte')
  strip(b, navy, 0.168, 0.085, 0.087, 0.149, 'soft')
  strip(b, gold, 0.095, 0.089, 0.089, 0.022)
  strip(b, gold, 0.232, 0.088, 0.087, 0.022)
  strip(b, ruby, 0.167, 0.09, 0.088, 0.053, 'soft')
  strip(b, red2, 0.168, 0.092, 0.09, 0.028, 'soft')
  bake(b)
  ell(hand, sun, 0, 0, 0, 0.09, 0.081, 0.082)
  ell(hand, cream, 0, 0.003, 0.034, 0.084, 0.074, 0.059)
  for (let k = 0; k < 3; k++) {
    const x = (k - 1) * 0.043
    ell(hand, '#ffe2aa', x, 0.006, 0.063, 0.032, 0.047, 0.037, 0.035 * (k - 1))
  }
  ell(hand, honey, -0.058, -0.015, 0.063, 0.034, 0.052, 0.03, 0.5)
  bake(hand)
}

function makeLeg(upper: Parent, lower: Parent, shoe: Parent) {
  shape(
    upper,
    navy,
    [
      [-0.055, 0.072, 0.09],
      [0.027, 0.114, 0.111],
      [0.105, 0.13, 0.136],
      [0.185, 0.138, 0.133],
      [0.266, 0.124, 0.127],
      [0.326, 0.092, 0.093],
      [0.37, 0.079, 0.086],
    ],
    'soft',
    40,
    0.052,
  )
  ell(upper, navy, 0, 0.338, 0, 0.094, 0.098, 0.091)
  strip(upper, '#1e4654', 0.284, 0.125, 0.13, 0.026, 'soft')
  bake(upper)
  ell(lower, navy, 0, 0.049, 0, 0.101, 0.122, 0.1)
  shape(lower, black, [
    [0.066, 0.088, 0.091],
    [0.15, 0.1, 0.103],
    [0.194, 0.085, 0.084],
    [0.32, 0.075, 0.081],
  ])
  strip(lower, ruby, 0.138, 0.107, 0.108, 0.075, 'soft')
  strip(lower, red2, 0.136, 0.11, 0.109, 0.034, 'soft')
  strip(lower, gold, 0.097, 0.11, 0.11, 0.014)
  strip(lower, flare, 0.172, 0.109, 0.108, 0.019)
  for (let j = 0; j < 2; j++) {
    const y = 0.21 + j * 0.049
    strip(lower, '#ca4a21', y, 0.094 - j * 0.004, 0.092 - j * 0.003, 0.022, 'soft')
  }
  bake(lower)
  shape(
    shoe,
    dark,
    [
      [-0.09, 0.114, 0.157, 0, 0.04],
      [-0.069, 0.12, 0.177, 0, 0.049],
      [-0.014, 0.121, 0.176, 0, 0.045],
      [0.024, 0.108, 0.158, 0, 0.03],
      [0.067, 0.094, 0.105],
      [0.12, 0.085, 0.086],
    ],
    'soft',
    32,
  )
  shape(shoe, cream, [
    [-0.099, 0.111, 0.159, 0, 0.044],
    [-0.092, 0.122, 0.181, 0, 0.049],
    [-0.068, 0.127, 0.183, 0, 0.048],
    [-0.059, 0.124, 0.179, 0, 0.05],
  ])
  shape(shoe, red2, [
    [-0.063, 0.123, 0.185, 0, 0.048],
    [-0.054, 0.127, 0.188, 0, 0.047],
    [-0.04, 0.123, 0.186, 0, 0.046],
  ])
  strip(shoe, gold, 0.076, 0.097, 0.101, 0.017)
  for (let f of [-1, 1]) {
    line(
      shoe,
      gold,
      [
        [0, 0.005, 0.212],
        [0.041 * f, 0.034, 0.184],
        [0.071 * f, 0.021, 0.15],
        [0.055 * f, 0.015, 0.178],
      ],
      0.009,
      'metal',
    )
  }
  bake(shoe)
}

function makeClub(t: Parent) {
  shape(
    t,
    '#a13715',
    [
      [-0.199, 0.032, 0.032],
      [-0.185, 0.041, 0.041],
      [0.034, 0.036, 0.036],
      [0.39, 0.046, 0.046],
      [0.49, 0.044, 0.044],
      [0.5, 0.036, 0.036],
    ],
    'soft',
    22,
  )
  strip(t, red2, 0.253, 0.045, 0.045, 0.353, 'soft')
  strip(t, '#b82c12', -0.13, 0.043, 0.043, 0.087, 'soft')
  for (const y of [-0.168, 0.11, 0.399, 0.464]) {
    strip(t, black, y, 0.0475, 0.0475, 0.032, 'soft')
    strip(t, gold, y - 0.017, 0.049, 0.049, 0.012)
    strip(t, flare, y + 0.017, 0.049, 0.049, 0.012)
  }
  strip(t, '#ffbd52', 0.498, 0.042, 0.042, 0.011, 'soft')
  for (let i = 0; i < 3; i++) {
    const x = (i * TAU) / 3
    line(
      t,
      '#f27327',
      [
        [0.045 * Math.cos(x), 0.16, 0.045 * Math.sin(x)],
        [0.045 * Math.cos(x + 0.29), 0.33, 0.045 * Math.sin(x + 0.29)],
      ],
      0.0026,
      'soft',
      4,
    )
  }
  bake(t)
}

function plume(base: Parent, f: number) {
  const cs: V[] = [
    [0.12 * f, 0.288, -0.005],
    [0.18 * f, 0.389, -0.048],
    [0.343 * f, 0.492, -0.125],
    [0.539 * f, 0.516, -0.201],
    [0.788 * f, 0.398, -0.28],
  ]
  line(base, ink, cs, 0.013, 'matte', 24)
  const trail = new T.CatmullRomCurve3(cs.map(vec))
  for (let i = 3; i < 18; i++) {
    const t = i / 18,
      p = trail.getPoint(t),
      a = trail.getTangent(t),
      r = 0.017 * Math.sin(t * 3) + 0.005
    const el = ell(
      base,
      i % 4 === 0 ? gold : i % 4 === 1 ? jade : ink,
      p.x,
      p.y,
      p.z,
      0.036,
      r,
      0.015,
      Math.atan2(a.y, a.x),
      'soft',
      10,
    )
    el.rotation.y = -0.05 * f
  }
  const p = trail.getPoint(0.959)
  ell(base, navy, p.x, p.y, p.z, 0.066, 0.033, 0.017, -0.55 * f)
  ell(base, gold, p.x, p.y, p.z + 0.014, 0.038, 0.022, 0.011, -0.6 * f, 'metal')
  ell(base, jade, p.x, p.y, p.z + 0.023, 0.021, 0.014, 0.008, -0.5 * f)
  bake(base)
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

export function tiger() {
  const root = new G(),
    head = group(root),
    torso = group(root)
  const parts: Piece = {}
  makeHead(head)
  makeTorso(torso)
  for (const s of sides) {
    for (const k of ['a', 'b', 'hand', 'club', 'leg', 'lower', 'shoe', 'plume', 'ribbon', 'wrap'])
      parts[k + s] = group(k === 'plume' ? head : root)
    makeArm(parts['a' + s], parts['b' + s], parts['hand' + s])
    makeLeg(parts['leg' + s], parts['lower' + s], parts['shoe' + s])
    makeClub(parts['club' + s])
    plume(parts['plume' + s], sign(s))
    sash(parts['ribbon' + s], sign(s), s === 'R')
    parts['ribbon' + s].scale.setScalar(s === 'R' ? 0.76 : 1)
    sash(parts['wrap' + s], sign(s))
    parts['wrap' + s].scale.set(0.52, 0.37, 0.8)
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
    head.position.set(...plus(pose.head, [0, breathe, 0.005]))
    head.rotation.set(
      0.024 + 0.025 * Math.sin(time * 3),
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
      parts['plume' + s].rotation.z = k * 0.033 * Math.sin(time * 4 - 0.4) * m.low
      const wrap = parts['wrap' + s]
      wrap.position.set(...plus(pose.neck, [k * 0.114, -0.035, -0.102]))
      wrap.rotation.set(0.3, k * -0.8, k * (0.18 + 0.24 * sway - twist))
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

export function tigerStage(canvas: HTMLCanvasElement, size = 800, high = false) {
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
  const body = tiger()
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
