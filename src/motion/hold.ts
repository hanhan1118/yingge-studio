import type { Match } from './compare.ts'
// A drill progresses only on visible, consecutive, close observations.
// Unlike the moving player, there is no lag search. Held poses are compared at a single beat.
export type Hold = { beat: number; passed: Set<number>; last: number; ms: number; since: number }
export const HOLD_MS = 700
export const holdAt = (beat: number, passed = new Set<number>(), since = 0): Hold => ({
  beat,
  passed,
  last: 0,
  ms: 0,
  since,
})
export function watchHold(h: Hold, v: Match | null, wall: number): number {
  const target = v && v.value >= 84 && v.arms >= 74 && v.legs >= 74 && !v.mark.length
  if (!target || wall - h.last > 950 || wall < h.last || wall - h.since < 180) {
    h.ms = 0
    h.last = 0
  }
  if (target && wall - h.since >= 180) {
    if (h.last > 0) h.ms += Math.min(235, wall - h.last)
    h.last = wall
  }
  return Math.min(h.ms / HOLD_MS, 1)
}

// Entry is considered stable only with sustained, recent full-body evidence.
// No coordinates are kept by the countdown. Leaving the frame resets the timer.
export const newPresence = () => ({ first: 0, last: 0, seen: 0 })
export type Presence = ReturnType<typeof newPresence>
export function notePresence(p: Presence, visible: boolean, ms: number) {
  if (!visible || ms < p.last || ms - p.last > 800) {
    p.seen = 0
    p.first = 0
    p.last = 0
  }
  if (!visible) return
  if (!p.seen) p.first = ms
  p.seen++
  p.last = ms
}

export function isInFrame(p: Presence, ms: number) {
  return p.seen >= 3 && p.last - p.first >= 600 && ms >= p.last && ms - p.last < 650
}
