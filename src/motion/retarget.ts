import { atClip, dist, type Clip, type Flat, type XY } from './compare.ts'
import {
  betweenIK,
  clamp,
  joints,
  poseOf,
  sides,
  sign,
  type Arm,
  type Motion,
  type Pose,
} from './dance.ts'

// Front-view puppeteering for expressly authorized clips only. This projection
// cannot recover depth, force, hand configuration, prop orientation, or style.
export function interpolateBody(clip: Clip, t: number): Flat | null {
  const near = atClip(clip, t)
  if (!near?.xy || near.status !== 'one') return null
  const i = Math.max(0, Math.floor(t / clip.stride))
  const a = clip.frames[i]?.frame,
    b = clip.frames[i + 1]?.frame
  if (!a?.xy || !b?.xy || a.status !== 'one' || b.status !== 'one') return near.xy
  const u = clamp(t / clip.stride - i)
  return Object.fromEntries(
    joints.map((j) => {
      const p = a.xy![j],
        q = b.xy![j]
      return [j, [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]]
    }),
  ) as Flat
}

export function puppet(clip: Clip, t: number): Pose | null {
  if (!clip.allowPuppet) return null
  const a = interpolateBody(clip, t)
  if (!a) return null
  const middle = (a: XY, b: XY): XY => [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5]
  const feet = middle(a.aL, a.aR),
    hips = middle(a.hL, a.hR),
    shoulders = middle(a.sL, a.sR)
  const height = dist(hips, shoulders)
  if (!Number.isFinite(height) || height < 0.11 || feet[1] < hips[1]) return null
  const arm = (side: 'L' | 'R'): Arm => {
    const s = a[`s${side}`],
      e = a[`e${side}`],
      w = a[`w${side}`],
      f = sign(side)
    const angle = (p: XY, q: XY) => (Math.atan2(p[1] - q[1], f * (q[0] - p[0])) * 180) / Math.PI
    const up = angle(s, e),
      fore = angle(e, w),
      reach = dist(e, w) / height
    const z = Math.sqrt(1 - clamp(reach / 0.57, 0.58, 0.95) ** 2)
    const stick = clamp(62 - 0.19 * (up + 40), 38, 75)
    return [up, fore, stick, z]
  }
  const spread = (a.aR[0] - a.aL[0]) / height
  const low = clamp((1.74 - (feet[1] - hips[1]) / height) * 2.2, 0.15, 0.98)
  const m: Motion = {
    L: arm('L'),
    R: arm('R'),
    low,
    shift: clamp(((hips[0] - feet[0]) / height) * 4, -1, 1),
    tilt: clamp(((shoulders[0] - hips[0]) / height) * 34, -9, 9),
    lift: clamp(((a.aL[1] - a.aR[1]) / height) * 3.8, -1, 1),
    step: 0,
  }
  const p = poseOf(m, t, true)
  for (const s of sides) {
    const f = sign(s),
      ankle = p.p[`a${s}`],
      h = p.p[`h${s}`]
    ankle[0] = f * clamp(spread * 0.293, 0.18, 0.44)
    const bend = clamp(
      ((a[`k${s}`][0] - (a[`h${s}`][0] + a[`a${s}`][0]) / 2) / height) * 2.1,
      -0.8,
      0.8,
    )
    p.p[`k${s}`] = betweenIK(h, ankle, 0.359, 0.352, [f * 0.28 + bend, 0, 1])
  }
  return p
}
