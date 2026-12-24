// Run from the repository root with Node 24. Redirect stdout to beat/frames.json in gh-pages.
import { readFileSync } from 'node:fs'
import { compare, flatten, frameOf, overlayTarget } from '../src/motion/compare.ts'
import { edges, joints, sample } from '../src/motion/dance.ts'
import { courses } from '../src/motion/lessons.ts'

const lesson = courses.find((c) => c.id === 'base')
const { frames } = JSON.parse(readFileSync('tests/fixtures/poses.json', 'utf8')).base
const count = lesson.groups.length * 2
const xy = (points) => joints.map((j) => points[j].map((v) => Number(v.toFixed(5))))
const beats = Array.from({ length: count }, (_, i) => {
  const target = flatten(sample(lesson, i).p)
  const candidates = [i, (i + count - 1) % count].map((n) => {
    const frameIndex = (n * frames.length) / count
    const frame = frameOf(frames[frameIndex], 1, false)
    const reference = overlayTarget(frame, target)
    if (frame.status !== 'one' || !reference) throw new Error('Missing pose at ' + frameIndex)
    return {
      frame: frameIndex,
      score: Number(compare(frame.xy, target).value.toFixed(2)),
      body: xy(frame.xy),
      guide: xy(reference.xy),
    }
  })
  return { on: candidates[0], late: candidates[1] }
})
console.log(
  JSON.stringify({
    bpm: lesson.bpm,
    edges: edges.map((pair) => pair.map((j) => joints.indexOf(j))),
    wrists: [joints.indexOf('wL'), joints.indexOf('wR')],
    beats,
  }),
)
