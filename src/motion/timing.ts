// An observation belongs to the playback position at capture. We must not
// substitute the cursor position at the end of slow inference.
export type Timing = 'discard' | 'expired' | 'delayed' | 'current'
export function timingFor(ms: number, changed: boolean, hold: boolean): Timing {
  if (changed) return 'discard'
  if (!Number.isFinite(ms) || ms < 0 || ms > (hold ? 950 : 1500)) return 'expired'
  return ms > 350 ? 'delayed' : 'current'
}
