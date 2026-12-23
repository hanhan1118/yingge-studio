/** A separate beat cue. Only the transparent, pre-rendered WebP reaches the player. */
import * as T from 'three'
import { group, ell, line, ring, charm, bake } from '../../src/avatar/xiaobang'
const ivory = '#fff7e3',
  cream = '#ffe8cc',
  red = '#ce1c24',
  gold = '#f5b34d',
  ink = '#271c26',
  dark = '#5b1321'
const scene = new T.Scene()
const body = group(scene)
const head = group(scene)
const jaw = group(scene)
const paws = group(scene)
const fur = (base: T.Group, x: number, y: number, z: number, r: number) =>
  ell(base, ivory, x, y, z, r, r * 0.98, r * 0.91, 0, 'matte', 14)
const tau = 2 * Math.PI
for (const d of [-1, 1]) {
  for (const back of [0, 1]) {
    const x = d * (0.37 + 0.14 * back),
      z = 0.34 - 0.8 * back
    ell(paws, dark, x, 0.12, z, 0.237, 0.11, 0.225)
    ell(paws, red, x, 0.246, z, 0.205, 0.204, 0.198)
    for (let i = -1; i <= 1; i++)
      ell(paws, gold, x + i * 0.11, 0.098, z + 0.176 - 0.03 * i * i, 0.067, 0.066, 0.075)
    for (let i = 0; i < 15; i++)
      fur(
        paws,
        x + 0.174 * Math.sin((i * tau) / 15),
        0.223,
        z + 0.178 * Math.cos((i * tau) / 15),
        0.065,
      )
  }
}
ell(body, red, 0, 0.55, -0.34, 0.61, 0.469, 0.81)
for (let i = 0; i < 45; i++) {
  const a = (i * tau) / 45,
    s = Math.sin(a),
    c = Math.cos(a)
  fur(body, 0.584 * s, 0.416 + 0.073 * Math.cos(6 * a), -0.346 + 0.771 * c, 0.077)
  ell(
    body,
    gold,
    0.613 * s,
    0.513 + 0.073 * Math.cos(6 * a),
    -0.327 + 0.825 * c,
    0.054,
    0.05,
    0.043,
    0,
    'metal',
    10,
  )
}
ell(head, red, 0, 0, 0, 0.87, 0.67, 0.6, 0, 'soft', 48)
for (const d of [-1, 1]) {
  const ear = group(head)
  ear.position.set(d * 0.78, 0.331, -0.144)
  ear.rotation.z = -d * 0.58
  ell(ear, red, 0, 0, 0, 0.243, 0.311, 0.146)
  ell(ear, dark, 0, 0, 0.11, 0.19, 0.235, 0.082)
  for (let i = 0; i < 18; i++)
    fur(ear, 0.207 * Math.sin((i * tau) / 18), 0.255 * Math.cos((i * tau) / 18), 0.12, 0.087)
  for (let i = 0; i < 18; i++) {
    const a = (i / 17) * Math.PI * 0.66
    fur(head, d * 0.81 * Math.cos(a - 0.42), 0.12 + 0.62 * Math.sin(a - 0.42), -0.055, 0.103)
  }
  const eye = group(head)
  eye.position.set(d * 0.407, 0.153, 0.5)
  eye.rotation.y = d * 0.22
  ell(eye, dark, 0, 0, 0, 0.382, 0.388, 0.16)
  ring(eye, gold, 0, 0, 0.092, 0.35, 0.036)
  ell(eye, ivory, 0, 0, 0.104, 0.306, 0.31, 0.154)
  ring(eye, ink, 0, 0, 0.165, 0.289, 0.022)
  ell(eye, '#763620', -d * 0.055, -0.016, 0.21, 0.215, 0.215, 0.114, 0, 'glass', 38)
  ell(eye, ink, -d * 0.064, -0.015, 0.276, 0.163, 0.171, 0.085, 0, 'glass', 32)
  ell(eye, '#ffffff', -0.054 - d * 0.065, 0.059, 0.352, 0.052, 0.053, 0.017)
  ell(eye, cream, 0.041 - d * 0.069, -0.079, 0.352, 0.019, 0.019, 0.013)
  for (let i = 0; i <= 27; i++) {
    const a = -1.91 + i * 0.166
    const top = Math.max(0, Math.cos(a))
    fur(
      eye,
      d * 0.354 * Math.sin(a),
      0.36 * Math.cos(a),
      0.144,
      0.057 + top * 0.086 + 0.011 * Math.sin(i * 1.75),
    )
  }
  charm(head, d * 0.747, -0.19, 0.398, 0.15)
  ell(head, '#008572', d * 0.176, -0.119, 0.781, 0.118, 0.11, 0.09)
  ell(head, gold, d * 0.154, -0.067, 0.821, 0.119, 0.105, 0.083)
  ell(head, red, d * 0.154, -0.065, 0.878, 0.08, 0.077, 0.045)
}
// The raised horn, mirror and painted nose
for (let i = 0; i < 5; i++)
  ell(
    head,
    [red, ivory, red, cream, gold][i],
    0,
    0.63 + i * 0.064,
    0.118,
    0.194 - i * 0.03,
    0.089,
    0.187 - i * 0.028,
  )
ell(head, red, 0, 0.414, 0.558, 0.238, 0.243, 0.17)
ring(head, gold, 0, 0.416, 0.693, 0.176, 0.033)
ring(head, '#ffdc83', 0, 0.416, 0.709, 0.121, 0.023)
ell(head, '#71abb8', 0, 0.416, 0.72, 0.103, 0.105, 0.046, 0, 'glass')
ell(head, ivory, -0.026, 0.455, 0.76, 0.027, 0.029, 0.015)
ell(head, red, 0, 0.054, 0.731, 0.15, 0.172, 0.113)
ring(head, gold, 0, 0.056, 0.815, 0.116, 0.024)
ell(head, '#ff773e', 0, 0.044, 0.814, 0.092, 0.094, 0.063)
ell(head, ink, 0, -0.336, 0.565, 0.695, 0.298, 0.17)
ell(jaw, red, 0, 0, 0, 0.714, 0.254, 0.272)
ell(jaw, dark, 0, 0.036, 0.183, 0.627, 0.188, 0.116)
ell(jaw, '#ff775b', 0, 0.044, 0.27, 0.32, 0.086, 0.06)
for (let i = -6; i < 7; i++)
  ell(
    jaw,
    ivory,
    i * 0.078,
    -0.107 + 0.0027 * i * i,
    0.273 - 0.002 * i * i,
    0.045,
    0.054,
    0.044,
    0.07 * i,
  )
for (let i = -17; i < 18; i++) {
  const x = i * 0.041
  fur(jaw, x, -0.225 + 0.33 * x * x, 0.194 - 0.27 * x * x, 0.079)
  fur(head, x, -0.212 - 0.33 * x * x, 0.825 - 0.44 * x * x, 0.135 + 0.012 * Math.cos(1.71 * i))
  if (i % 2 === 0 && Math.abs(i) < 10)
    line(
      jaw,
      ivory,
      [
        [x, -0.218, 0.162],
        [x * 0.94, -0.34, 0.173],
        [x * 0.8 - 0.033, -0.475 + 0.09 * Math.abs(x) * 3, 0.143],
      ],
      0.036,
      'matte',
    )
}
for (const part of [body, head, jaw, paws]) bake(part)
const camera = new T.OrthographicCamera(-1.238, 1.238, 2.435, -0.041, 0.1, 24)
camera.position.set(0, 0.54, 8)
camera.lookAt(0, 0, 0)
scene.add(new T.HemisphereLight('#fff9ed', '#efc6b5', 1.65))
for (const [x, y, z, intensity] of [
  [-4, 6, 5, 1.91],
  [3, 1, 3, 0.62],
  [3, 2, -4, 2.45],
]) {
  const light = new T.DirectionalLight('#fff0df', intensity)
  light.position.set(x, y, z)
  scene.add(light)
}
const canvas = document.querySelector('canvas')!
const gl = new T.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
})
function lion(size: number, animated: boolean) {
  gl.setSize(size, size)
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = animated ? size * 4 : size
  const ctx = sheet.getContext('2d')!
  for (let i = 0; i < (animated ? 16 : 1); i++) {
    const phase = (tau * i) / 16
    const down = animated ? (1 + Math.cos(phase)) * 0.5 : 0
    body.position.y = -0.08 * down
    head.position.set(0, 1.448 - 0.164 * down, 0)
    head.rotation.set(0.181 * down - 0.038, 0.315, -0.094 + 0.075 * Math.sin(phase))
    jaw.position
      .copy(new T.Vector3(0, -0.454 + 0.081 * down, 0.481).applyEuler(head.rotation))
      .add(head.position)
    jaw.rotation.copy(head.rotation)
    gl.render(scene, camera)
    ctx.drawImage(canvas, (i % 4) * size, Math.floor(i / 4) * size)
  }
  return sheet.toDataURL('image/webp', animated ? 0.9 : 0.956).split(',')[1]
}
Object.assign(window, { lion, ready: true })
