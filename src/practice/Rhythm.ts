import { clamp } from '../motion/dance'

export class Rhythm {
  private ctx?: AudioContext
  async unlock() {
    try {
      this.ctx ??= new AudioContext()
      if (this.ctx.state === 'suspended') await this.ctx.resume()
    } catch {}
  }
  beat(index: number, count = false, volume = 0.64) {
    const a = this.ctx
    if (!a || a.state !== 'running' || !volume) return
    const now = a.currentTime,
      strong = index % 4 === 0
    function tone(
      f0: number,
      f1: number,
      len: number,
      loud: number,
      type: OscillatorType = 'sine',
    ) {
      const osc = a!.createOscillator(),
        gain = a!.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(f0, now)
      osc.frequency.exponentialRampToValueAtTime(f1, now + len * 0.35)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, clamp(volume) * loud), now + 0.004)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + len)
      osc.connect(gain)
      gain.connect(a!.destination)
      osc.start(now)
      osc.stop(now + len + 0.015)
    }
    if (count) {
      tone(724, 660, 0.18, 0.24)
      return
    }
    if (strong) {
      tone(182, 70, 0.49, 0.75)
      tone(360, 141, 0.23, 0.3, 'triangle')
      tone(840, 405, 0.054, 0.16)
    } else {
      tone(526, 374, 0.139, 0.34, 'triangle')
      tone(1315, 1211, 0.082, 0.11)
      tone(220, 121, 0.156, 0.19)
    }
  }
  dispose() {
    this.ctx?.close().catch(() => {})
    this.ctx = undefined
  }
}
