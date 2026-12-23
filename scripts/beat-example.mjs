// Regenerate the two pose overlays shown in the repository's eight-beat lesson.
import { readFileSync, writeFileSync } from 'node:fs'
import { compare, flatten, frameOf, overlayTarget } from '../src/motion/compare.ts'
import { edges, joints, sample } from '../src/motion/dance.ts'
import { courses } from '../src/motion/lessons.ts'

const { frames } = JSON.parse(readFileSync('tests/fixtures/poses.json', 'utf8')).base
const fifth = flatten(sample(courses[0], 4).p)
const ink = '#1b514c',
  teal = '#09796d',
  gold = '#bf7029'
function skeleton(points, guide) {
  const toXY = (joint) => points[joint].map((v, i) => (v * 420 - (i ? 13 : 0)).toFixed(2))
  const lines = edges.map(([a, b]) => `M${toXY(a)}L${toXY(b)}`).join(' ')
  const color = guide ? gold : teal
  const dots = joints.map((j) => {
    const [x, y] = toXY(j)
    return `<circle cx="${x}" cy="${y}" r="${j.startsWith('w') ? 7 : 4.5}"/>`
  })
  return `<path d="${lines}" fill="none" stroke="${color}" stroke-width="${guide ? 3 : 5}" ${guide ? 'stroke-dasharray="6 6"' : ''}/>
   <g fill="${guide ? '#fffbf0' : color}" stroke="${guide ? color : '#fff'}" stroke-width="2">${dots.join('\n')}</g>`
}

function panel(index, offset, label) {
  const frame = frameOf(frames[index], 1, false)
  const reference = overlayTarget(frame, fifth)
  if (!reference || frame.status !== 'one') throw Error('Unusable sample frame ' + index)
  const value = compare(frame.xy, fifth).value.toFixed(2)
  return `<g transform="translate(${offset} 0)">
   <text x="210" y="42" font-size="24" font-weight="bold">${label}</text>
   <text x="210" y="76" font-size="20" fill="${ink}">${value} / 100</text>
   ${skeleton(reference.xy, true)}
   ${skeleton(frame.xy, false)}
  </g>`
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 435" role="img">
 <title>Two synthetic poses compared with the fifth beat</title>
 <desc>The wrists open on beat five. One beat earlier they are still close together. Both poses have similar foot placement.</desc>
 <rect width="880" height="435" rx="18" fill="#fffaf0"/>
 <g font-family="Arial, sans-serif" text-anchor="middle" fill="#30251e" stroke-linecap="round">
  <path d="M440 36V364M32 376H848" stroke="#dfd1bb"/>
  ${panel(80, 10, 'On beat')}
  ${panel(60, 450, 'One beat late')}
  <path d="M207 405H251" stroke="${teal}" stroke-width="5"/>
  <text x="270" y="412" text-anchor="start" font-size="20">Synthetic learner</text>
  <path d="M468 405H512" stroke="${gold}" stroke-width="3" stroke-dasharray="6 6"/>
  <text x="530" y="412" text-anchor="start" font-size="20">Beat 5 target</text>
 </g>
</svg>`
writeFileSync('docs/beat-five.svg', svg + '\n')
