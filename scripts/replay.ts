/** Replay saved detections without starting a camera or rerunning inference. */
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { compare, flatten, frameOf } from '../src/motion/compare.ts'
import { sample } from '../src/motion/dance.ts'
import { courses } from '../src/motion/lessons.ts'
import type { Detected } from '../src/vision/inference.ts'

type Recording = { video: string; sha256: string; frames: Detected[] }
export function replay() {
  const data: Record<string, Recording> = JSON.parse(
    readFileSync('tests/fixtures/poses.json', 'utf8'),
  )
  return courses.map((course) => {
    const { id } = course
    const { video, sha256, frames } = data[id]
    const actual = createHash('sha256')
      .update(readFileSync('public/' + video))
      .digest('hex')
    if (actual !== sha256) throw new Error('Fixture does not match ' + video)
    const wrists = new Set<number>()
    let accepted = 0,
      aligned = 0,
      shifted = 0
    // Each square clip contains one loop. Keep phase fixed across both comparisons.
    const beats = course.groups.length * 2
    frames.forEach((people, i) => {
      const { status, xy } = frameOf(people, 1, false)
      if (status !== 'one' || !xy) return
      const beat = (i * beats) / frames.length
      wrists.add(xy.wL[0])
      aligned += compare(xy, flatten(sample(course, beat).p)).value
      shifted += compare(xy, flatten(sample(course, beat + 1).p)).value
      accepted++
    })
    if (!accepted) throw new Error('No usable frames for ' + id)
    const mean = (sum: number) => Number((sum / accepted).toFixed(2))
    return {
      id,
      frames: frames.length,
      accepted,
      distinctWrists: wrists.size,
      aligned: mean(aligned),
      shifted: mean(shifted),
    }
  })
}

if (import.meta.main) console.table(replay())
