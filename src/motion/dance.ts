// Forward kinematics and beat interpolation. +X is right on the learner's mirrored display.
export type V = [number, number, number]
export type Side = 'L' | 'R'
export type Joint =
  'sL' | 'sR' | 'eL' | 'eR' | 'wL' | 'wR' | 'hL' | 'hR' | 'kL' | 'kR' | 'aL' | 'aR'
export type Body = Record<Joint, V>
export type Arm = [number, number, number, number] // shoulder, forearm, mallet angle, forward reach
export interface Motion {
  L: Arm
  R: Arm
  low: number
  shift: number
  tilt: number
  step: number
  lift: number
}

export interface Pose {
  p: Body
  neck: V
  head: V
  center: V
  m: Motion
  phase: number
}

export type Segment = {
  title: string
  cue: string
  tips: string
  keys: Motion[]
  check: 'stance' | 'arms' | 'cross' | 'travel' | 'both'
  short: string
}

export type Course = {
  id: string
  name: string
  subtitle: string
  desc: string
  groups: Segment[]
  level: string
  bpm: number
  rounds: number
  source: number
  color: string
}

export const joints: Joint[] = [
  'sL',
  'sR',
  'eL',
  'eR',
  'wL',
  'wR',
  'hL',
  'hR',
  'kL',
  'kR',
  'aL',
  'aR',
]
export const edges: [Joint, Joint][] = [
  ['sL', 'sR'],
  ['sR', 'eR'],
  ['eR', 'wR'],
  ['sL', 'eL'],
  ['eL', 'wL'],
  ['sL', 'hL'],
  ['sR', 'hR'],
  ['hL', 'hR'],
  ['hL', 'kL'],
  ['kL', 'aL'],
  ['hR', 'kR'],
  ['kR', 'aR'],
]
export const sides: Side[] = ['L', 'R']
export const sign = (s: Side) => (s === 'L' ? -1 : 1)
export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x))
export function plus(a: V, b: V): V {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

export function minus(a: V, b: V): V {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

export function scale(a: V, n: number): V {
  return [a[0] * n, a[1] * n, a[2] * n]
}

export function mixv(a: V, b: V, n = 0.5): V {
  return plus(a, scale(minus(b, a), n))
}

export function norm(a: V): V {
  return scale(a, 1 / Math.max(0.0001, Math.hypot(...a)))
}

export const rad = (deg: number) => (deg * Math.PI) / 180
export const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export function betweenIK(from: V, to: V, l1: number, l2: number, pole: V): V {
  const d = minus(to, from),
    n = norm(d)
  const len = Math.max(0.015, Math.min(l1 + l2 - 0.0001, Math.hypot(...d)))
  const a = (l1 * l1 - l2 * l2 + len * len) / (2 * len)
  const bend = norm(minus(pole, scale(n, dot(n, pole))))
  return plus(plus(from, scale(n, a)), scale(bend, Math.sqrt(Math.max(0, l1 * l1 - a * a))))
}

export const lengthOf = (course: Course) => course.groups.length * 2 * course.rounds
export const seconds = (course: Course) => (lengthOf(course) * 60) / course.bpm
export const line = (a: number, b: number, t: number) => a + (b - a) * t
export function tween(a: Motion, b: Motion, t: number): Motion {
  const arm = (l: Arm, r: Arm) => l.map((q, i) => line(q, r[i], t)) as Arm
  return {
    L: arm(a.L, b.L),
    R: arm(a.R, b.R),
    low: line(a.low, b.low, t),
    shift: line(a.shift, b.shift, t),
    tilt: line(a.tilt, b.tilt, t),
    lift: line(a.lift, b.lift, t),
    step: line(a.step, b.step, t),
  }
}

export function stateAt(c: Course, beat: number, focus = -1): Motion {
  const gs = focus >= 0 ? [c.groups[focus]] : c.groups,
    span = gs.length * 2,
    t = ((beat % span) + span) % span
  const i = Math.floor(t),
    w = t - i,
    get = (n: number) => gs[Math.floor((n % span) / 2)].keys[n % 2]
  const p = clamp((w - 0.11) / 0.89)
  const m = tween(get(i), get(i + 1), p * p * (3 - 2 * p))
  m.low += 0.055 * Math.sin(2 * Math.PI * (w + 0.12))
  return m
}

export function poseOf(m: Motion, phase: number, mascot = false, soft = false): Pose {
  const p = {} as Body
  const x = m.shift * (mascot ? 0.093 : 0.114),
    low = m.low * (soft ? 0.42 : 1)
  const hipY = (mascot ? 0.699 : 0.92) - low * (mascot ? 0.14 : 0.158)
  const turn = rad(m.tilt),
    shoulderW = mascot ? 0.208 : 0.194
  const center: V = [x, hipY, 0],
    neck: V = [x + turn * 0.41, hipY + (mascot ? 0.432 : 0.536), 0.046]
  const head: V = plus(neck, [turn * 0.18, mascot ? 0.299 : 0.164, 0.045])
  for (const s of sides) {
    const f = sign(s)
    const h = (p[`h${s}`] = plus(center, [f * (mascot ? 0.138 : 0.103), 0, 0]))
    const a = (p[`a${s}`] = [
      f * ((mascot ? 0.393 : 0.332) - Math.max(0, f * m.step) * 0.102),
      0.096 + Math.max(0, f * m.lift) * (soft ? 0.015 : 0.127),
      0.039 + Math.max(0, f * m.step) * 0.068,
    ])
    p[`k${s}`] = betweenIK(h, a, mascot ? 0.359 : 0.442, mascot ? 0.352 : 0.43, [f * 0.61, 0, 1])
    const sh = (p[`s${s}`] = plus(neck, [
      f * shoulderW,
      0.008 - f * turn * 0.27 - (mascot ? 0.1 : 0.053),
      -turn * f * 0.25,
    ]))
    const [ang, fore, , z] = m[s]
    const delta = (alpha: number, len: number, q: number): V => [
      f * len * Math.cos(rad(alpha)) * Math.sqrt(1 - q * q),
      len * Math.sin(rad(alpha)) * Math.sqrt(1 - q * q),
      q * len,
    ]
    const e = (p[`e${s}`] = plus(sh, delta(ang, mascot ? 0.304 : 0.3, z * 0.46)))
    p[`w${s}`] = plus(e, delta(fore, mascot ? 0.284 : 0.276, z))
  }
  return { p, neck, head, center, m, phase }
}

export function sample(c: Course, t: number, mascot = false, soft = false, focus = -1) {
  return poseOf(stateAt(c, t, focus), t, mascot, soft)
}
