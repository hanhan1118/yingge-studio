import type { Detected } from '../vision/inference'
import {
  clamp,
  edges,
  joints,
  sample,
  type Body,
  type Course,
  type Joint,
  type Segment,
} from './dance.ts'

export type XY = [number, number]
export type Flat = Record<Joint, XY>
export type Status = 'one' | 'empty' | 'several' | 'crop' | 'small' | 'uncertain' | 'angle'
export type Frame = { xy: Flat | null; ratio: number; status: Status; hidden: Joint[] }
export type Marker = { at: number; frame: Frame }
export type Clip = {
  allowPuppet?: boolean
  example?: boolean
  url: string
  start: number
  duration: number
  frames: Marker[]
  ratio: number
  stride: number
  valid: number
}

export const absence: Record<Exclude<Status, 'one'>, string> = {
  empty: '请在画面中央站好，光线照向身体',
  several: '检测到多人，请单人入镜',
  crop: '往后退一点，双手和双脚都要入镜',
  small: '请靠近一点，保持全身入镜',
  uncertain: '关节被遮挡，请面向镜头、拉开双手',
  angle: '请正面站立，让双肩都朝向镜头',
}

export const vec = (a: XY, b: XY): XY => [b[0] - a[0], b[1] - a[1]]
const len = (a: XY) => Math.hypot(...a)
export const dist = (a: XY, b: XY) => len(vec(a, b))
const mid = (a: XY, b: XY): XY => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
const torso = (p: Flat) => dist(mid(p.sL, p.sR), mid(p.hL, p.hR))
export function flatten(p: Body): Flat {
  // Orthographic frontal projection, y downward, in the viewer's left/right order.
  return Object.fromEntries(joints.map((j) => [j, [p[j][0], -p[j][1]]])) as Flat
}

export function frameOf(raw: Detected, ratio: number, mirrored: boolean): Frame {
  const result: Frame = { xy: null, status: 'empty', ratio, hidden: [] }
  if (!Number.isFinite(ratio) || ratio <= 0 || !raw.length) return result
  if (raw.length > 1) return { ...result, status: 'several' }
  if (raw[0].length !== 12) return { ...result, status: 'uncertain' }
  const p = {} as Flat
  let outside = false
  joints.forEach((j, i) => {
    const [u, v, vis] = raw[0][mirrored ? i : i ^ 1]
    p[j] = [(mirrored ? 1 - u : u) * ratio, v]
    if (!Number.isFinite(u + v + vis) || u < 0.013 || v < 0.013 || u > 0.987 || v > 0.986) {
      outside = true
      result.hidden.push(j)
    } else if (vis <= 0.54) result.hidden.push(j)
  })
  result.xy = p
  const h = torso(p)
  if (outside) return { ...result, status: 'crop' }
  if (result.hidden.length) return { ...result, status: 'uncertain' }
  if (h < 0.115) return { ...result, status: 'small' }
  if (Math.max(p.aL[1], p.aR[1]) > 0.968 || Math.min(p.sL[1], p.sR[1]) < 0.086)
    return { ...result, status: 'crop' }
  if ((p.sR[0] - p.sL[0]) / h < 0.36 || mid(p.sL, p.sR)[1] >= mid(p.hL, p.hR)[1])
    return { ...result, status: 'angle' }
  if (edges.some(([a, b]) => dist(p[a], p[b]) / h < 0.076 || dist(p[a], p[b]) / h > 1.55))
    return { ...result, status: 'uncertain' }
  return { ...result, status: 'one' }
}

export function atClip(c: Clip, t: number): Frame | null {
  const f = c.frames[Math.min(c.frames.length - 1, Math.round(Math.max(0, t) / c.stride))]
  return f && Math.abs(f.at - t) < Math.max(0.235, c.stride * 1.1) ? f.frame : null
}

const angle = (a: XY, b: XY) =>
  (Math.acos(clamp((a[0] * b[0] + a[1] * b[1]) / Math.max(0.00001, len(a) * len(b)), -1, 1)) *
    180) /
  Math.PI
function features(p: Flat) {
  const s = mid(p.sL, p.sR),
    h = mid(p.hL, p.hR),
    a = mid(p.aL, p.aR)
  const n = Math.max(torso(p), 0.0001)
  return {
    n,
    s,
    h,
    a,
    shift: (h[0] - a[0]) / n,
    wide: (p.aR[0] - p.aL[0]) / n,
    highL: (p.sL[1] - p.wL[1]) / n,
    highR: (p.sR[1] - p.wR[1]) / n,
    open: (p.wR[0] - p.wL[0]) / n,
    feet: (p.aL[1] - p.aR[1]) / n,
    lean: (s[0] - h[0]) / n,
  }
}

type Issue = { size: number; message: string; part: Joint[] }
export interface Match {
  value: number
  arms: number
  legs: number
  tip: string
  mark: Joint[]
}

export function compare(p: Flat, q: Flat, type: Segment['check'] = 'both'): Match {
  const a = features(p),
    b = features(q)
  const issues: Issue[] = []
  const issue = (size: number, message: string, ...part: Joint[]) => {
    if (size > 1) issues.push({ size, message, part })
  }
  const bone = (x: Joint, y: Joint) => angle(vec(p[x], p[y]), vec(q[x], q[y]))
  let arms = 0,
    legs = 0
  for (const side of ['L', 'R'] as const) {
    const s = ('s' + side) as Joint,
      e = ('e' + side) as Joint,
      w = ('w' + side) as Joint,
      h = ('h' + side) as Joint,
      k = ('k' + side) as Joint,
      f = ('a' + side) as Joint
    const dr = side === 'L' ? '左' : '右'
    const up = bone(s, e),
      lo = bone(e, w),
      knee = bone(h, k),
      shin = bone(k, f)
    const height = side === 'L' ? a.highL - b.highL : a.highR - b.highR
    arms +=
      (clamp((up + lo - 14) / 152) * 0.72 + clamp((Math.abs(height) - 0.09) / 1.05) * 0.28) / 2
    legs += clamp((knee + shin - 10) / 105) * 0.25
    issue(
      Math.abs(height) / 0.35,
      dr + (height > 0 ? '手稍微放低，肩膀放松' : '手稍微抬高，手腕别绷紧'),
      w,
    )
    issue(up / 40, dr + '肘顺着示范调整方向', e)
    issue(lo / 56, '观察' + dr + '手腕和手肘的相对位置', w, e)
    issue(knee / 34, '观察' + dr + '腿方向，膝盖与脚尖同向', k)
  }
  const spread = a.wide - b.wide,
    open = a.open - b.open,
    shift = a.shift - b.shift,
    lift = a.feet - b.feet,
    lean = a.lean - b.lean
  legs +=
    0.2 * clamp((Math.abs(spread) - 0.115) / 0.86) +
    0.17 * clamp((Math.abs(shift) - 0.065) / 0.37) +
    0.13 * clamp((Math.abs(lift) - 0.07) / 0.36)
  arms = arms * 0.88 + 0.12 * clamp((Math.abs(open) - 0.145) / 1.32)
  const w =
    type === 'stance'
      ? 0.34
      : type === 'arms' || type === 'cross'
        ? 0.73
        : type === 'travel'
          ? 0.32
          : 0.57
  const score = (x: number) => clamp(1 - x) * 100
  issue(
    Math.abs(open) / 0.65,
    open > 0 ? '双手再靠近一点，空拳不相撞' : '双臂向外打开一点',
    'wL',
    'wR',
  )
  issue(Math.abs(lean) / 0.28, '上身保持平稳，目光看向前方', 'sL', 'sR')
  issue(
    Math.abs(spread) / 0.46,
    spread > 0 ? '双脚收近一点，保持舒适' : '双脚稍稍分开，量力而行',
    'aL',
    'aR',
  )
  issue(
    Math.abs(shift) / 0.195,
    '重心稍向' + (shift > 0 ? '左' : '右') + '侧移动，先站稳',
    'hL',
    'hR',
  )
  issue(Math.abs(lift) / 0.23, '先把脚步放慢，对照两脚落地时机', 'aL', 'aR')
  const feedback = issues.sort((x, y) => y.size - x.size)[0]
  const value = score(w * arms + (1 - w) * legs)
  return {
    value,
    arms: score(arms),
    legs: score(legs),
    tip: feedback?.message || '动作接近示范，跟着节拍继续',
    mark: feedback?.part || [],
  }
}

export function judge(
  p: Flat,
  c: Course,
  t: number,
  clip: Clip | null,
  seconds: number,
): Match | null {
  const shifts = clip ? [0, -0.12, -0.23, 0.08] : [0, -0.1, -0.2, -0.26, 0.085]
  let best: Match | null = null
  for (const delay of shifts) {
    const at = clamp(t + delay, 0, seconds - 0.00001),
      beat = (at * c.bpm) / 60
    const frame = clip ? atClip(clip, at) : null
    if (clip && frame?.status !== 'one') {
      if (!delay) return null
      continue
    }
    const target = frame?.xy || flatten(sample(c, beat).p)
    const check = clip ? 'both' : c.groups[Math.floor(beat / 2) % c.groups.length].check
    let v = compare(p, target, check)
    if (!best || v.value > best.value) best = v
  }
  return best
}

export type GroupStats = {
  n: number
  sum: number
  arms: number
  legs: number
  cues: Map<string, number>
}

export type Totals = {
  observed: number
  groups: GroupStats[]
  elapsed: number
  covered: Set<number>
}

export const fresh = (groups: number): Totals => ({
  observed: 0,
  elapsed: 0,
  groups: Array.from({ length: groups }, () => ({
    n: 0,
    sum: 0,
    arms: 0,
    legs: 0,
    cues: new Map<string, number>(),
  })),
  covered: new Set(),
})
export function record(a: Totals, v: Match | null, idx: number, t: number) {
  a.observed++
  if (!v || !a.groups[idx]) return
  const r = a.groups[idx]
  r.n++
  r.sum += v.value
  r.arms += v.arms
  r.legs += v.legs
  if (v.mark.length) r.cues.set(v.tip, 1 + (r.cues.get(v.tip) || 0))
  a.covered.add(Math.floor(t * 4))
}

export function summary(data: Totals) {
  const n = data.groups.reduce((s, r) => s + r.n, 0)
  const avg = (key: 'sum' | 'arms' | 'legs') =>
    n >= 5 ? Math.round(data.groups.reduce((s, g) => s + g[key], 0) / n) : null
  const groups = data.groups.map((g) => (g.n >= 3 ? Math.round(g.sum / g.n) : null))
  const coverage = data.observed ? Math.round((100 * n) / data.observed) : 0
  const enough = n >= 5 && data.covered.size >= 4 && n * 100 >= data.observed * 35
  return {
    n,
    observed: data.observed,
    coverage,
    enough,
    value: enough ? avg('sum') : null,
    arms: enough ? avg('arms') : null,
    legs: enough ? avg('legs') : null,
    groups,
    elapsed: Math.round(data.elapsed),
  }
}

export type Report = ReturnType<typeof summary>
// Derive at most one actionable prompt from repeated, consistent corrections.
// Do not attach this to a saved history entry. A single outlier should not drive a recommendation.
export function nextFocus(data: Totals) {
  const report = summary(data)
  if (!report.enough || report.coverage < 65) return null
  let best: { group: number; message: string; count: number; total: number; share: number } | null =
    null
  data.groups.forEach((g, index) => {
    if (g.n < 6) return
    const ranked = [...g.cues.entries()].sort((a, b) => b[1] - a[1])
    if (!ranked.length || ranked[0][1] === ranked[1]?.[1]) return
    const [message, count] = ranked[0],
      share = count / g.n
    if (count >= 4 && share >= 0.35 && (!best || share > best.share))
      best = { group: index, message, count, total: g.n, share }
  })
  return best as {
    group: number
    message: string
    count: number
    total: number
    share: number
  } | null
}

// For optional visual guidance only. Match the average ankle and projected shoulder-to-ankle height.
// The comparison itself always uses the raw detected joints.
export function overlayTarget(frame: Frame | null, target: Flat | null): Frame | null {
  if (!target || !frame?.xy || frame.status !== 'one') return null
  const a = features(frame.xy),
    b = features(target)
  const f = (a.a[1] - a.s[1]) / Math.max(0.001, b.a[1] - b.s[1])
  const points = {} as Flat
  const hidden: Joint[] = []
  for (const j of joints) {
    const u = a.a[0] + (target[j][0] - b.a[0]) * f
    const v = a.a[1] + (target[j][1] - b.a[1]) * f
    if (u < 0 || u > frame.ratio || v < 0 || v > 1) hidden.push(j)
    points[j] = [u, v]
  }
  return { status: 'one', xy: points, ratio: frame.ratio, hidden }
}
