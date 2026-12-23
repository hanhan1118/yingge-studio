import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { replay } from '../scripts/replay.ts'
import { customCourse, still } from '../src/app/store.ts'
import { law, sources, strands } from '../src/heritage/origins.ts'
import {
  atClip,
  compare,
  flatten,
  frameOf,
  fresh,
  judge,
  nextFocus,
  overlayTarget,
  record,
  summary,
  type Clip,
  type Flat,
} from '../src/motion/compare.ts'
import { joints, sample, seconds, type Joint } from '../src/motion/dance.ts'
import { holdAt, isInFrame, newPresence, notePresence, watchHold } from '../src/motion/hold.ts'
import { courses } from '../src/motion/lessons.ts'
import { interpolateBody, puppet } from '../src/motion/retarget.ts'
import { timingFor } from '../src/motion/timing.ts'

test('all synthetic clips match the expected beat better than a one-beat shift', () => {
  const rows = replay()
  assert.equal(rows.length, courses.length)
  for (const row of rows) {
    assert.equal(row.accepted, row.frames, row.id)
    assert(row.distinctWrists > row.frames * 0.81, row.id)
    assert(row.aligned > row.shifted + 6, row.id)
  }
})
const flat = (i = 0, t = 0) => flatten(sample(courses[i], t).p)
function synthetic(q: Flat, ratio = 1, mirror = false) {
  return joints.map((_, i) => {
    const [x, y] = q[joints[mirror ? i : i ^ 1]]
    return [0.5 + ((mirror ? -1 : 1) * x * 0.44) / ratio, y * 0.44 + 0.911, 0.97] as [
      number,
      number,
      number,
    ]
  })
}

test('six complete practice sequences and finite joint tracks', () => {
  assert.equal(courses.length, 6)
  for (const [i, c] of courses.entries()) {
    const beats = 2 * c.groups.length
    assert.ok(seconds(c) > 25 && seconds(c) < 42)
    for (let j = 0; j < beats; j++) {
      assert(existsSync('public/xiaobang/atlas/' + i + '-' + j + '.webp'))
      assert(existsSync('public' + still(i, Math.floor(j / 2), j % 2)))
    }
    for (let frame = 0; frame < beats * 20; frame++) {
      const pose = sample(c, frame / 20),
        next = sample(c, (frame + 1) / 20)
      for (const id of joints) {
        assert(pose.p[id].every(Number.isFinite))
        assert(Math.hypot(...pose.p[id].map((a, i) => a - next.p[id][i])) < 0.19, id)
      }
      const xy = flatten(pose.p)
      assert.equal(compare(xy, xy).value, 100)
    }
  }
})

test('horizontal flip, aspect correction, and detector order preserve physical hand labels', () => {
  const xy = flat(1, 0)
  for (const ratio of [0.86, 1, 1.77])
    for (const flip of [true, false]) {
      const frame = frameOf([synthetic(xy, ratio, flip)], ratio, flip)
      assert.equal(frame.status, 'one')
      assert(frame.xy!.wL[1] < frame.xy!.wR[1])
      assert.equal(compare(frame.xy!, xy).value, 100)
    }
})

test('discard multiple, cropped, empty and occluded frames', () => {
  let p = synthetic(flat())
  assert.equal(frameOf([], 1, false).status, 'empty')
  assert.equal(frameOf([p, p], 1, false).status, 'several')
  p[0][2] = 0.54
  assert.equal(frameOf([p], 1, false).status, 'uncertain')
  p[0][1] = 1
  assert.equal(frameOf([p], 1, false).status, 'crop')
  assert.equal(frameOf([p.slice(0, 9)], 1, false).status, 'uncertain')
  const turned = synthetic(flat())
  turned[0][0] = turned[1][0] + 0.025
  assert.equal(frameOf([turned], 1, false).status, 'angle')
})

test('scale and translation invariance, side-specific feedback and contrast', () => {
  const p = flat(0, 0),
    changed = structuredClone(p)
  for (const j of joints) {
    changed[j][0] = p[j][0] * 0.58 + 0.26
    changed[j][1] = p[j][1] * 0.58 + 1.56
  }
  assert.equal(compare(changed, p).value, 100)
  changed.wL[1] += 0.6
  const r = compare(changed, p)
  assert(r.mark.includes('wL') && r.tip.includes('左'))
  assert(r.value < 95)
  assert.equal(r.legs, 100)
  const low = flat(0, 3),
    spread = flat(0, 4)
  assert(compare(low, spread).value < 79)
  assert(compare(flat(1, 0), flat(1, 4), 'arms').value < 82)
})

test('timing slack matches a small delay, no reward for a full phase error', () => {
  const c = courses[0],
    t = (4 * 60) / 72
  assert(judge(flat(0, 4), c, t + 0.2, null, seconds(c))!.value > 98)
  assert(judge(flat(0, 3), c, t, null, seconds(c))!.value < 90)
})

test('a local reference with missing evidence never generates feedback', () => {
  const f = frameOf([synthetic(flat())], 1, false)
  const clip: Clip = {
    start: 0,
    duration: 2,
    valid: 8,
    ratio: 1,
    stride: 0.125,
    url: 'blob:local',
    frames: Array.from({ length: 16 }, (_, i) => ({
      at: i / 8,
      frame: i === 9 ? frameOf([], 1, false) : f,
    })),
  }
  assert.equal(atClip(clip, 1)?.status, 'one')
  assert.equal(atClip(clip, 1.125)?.status, 'empty')
  assert.equal(judge(flat(), customCourse(2), 1.125, clip, 2), null)
})

test('reports require time coverage and usable frames, reject zero/one repeated sample', () => {
  const state = fresh(4),
    m = compare(flat(), flat())
  assert.equal(summary(state).value, null)
  for (let i = 0; i < 5; i++) record(state, m, 0, 0)
  assert.equal(summary(state).value, null)
  for (let i = 0; i < 4; i++) record(state, m, 0, i * 0.25)
  assert.equal(summary(state).value, 100)
  assert.equal(summary(state).groups[1], null)
  for (let i = 0; i < 18; i++) record(state, null, 1, 1 + i * 0.25)
  assert.equal(summary(state).value, null)
})

test('heritage catalog contains source links only and no direct media', () => {
  assert.equal(strands.length, 3)
  assert.equal(sources.length, 9)
  for (const s of sources) assert(/^https:\/\/(?:tv|xczx)\.cctv\.com\/[\w./]+\.shtml$/.test(s.url))
  for (const a of law) assert(a[1].startsWith('https://'))
})

test('holds require continuous evidence. A skip or visibility gap must not advance a pose', () => {
  const ok = compare(flat(), flat()),
    h = holdAt(0)
  for (let t = 200; t <= 600; t += 100) assert(watchHold(h, ok, t) < 1)
  assert.equal(watchHold(h, null, 650), 0)
  assert.equal(watchHold(h, ok, 710), 0)
  assert.equal(watchHold(h, ok, 1750), 0)
  for (let t = 1850; t < 2450; t += 100) assert(watchHold(h, ok, t) < 1)
  assert.equal(watchHold(h, ok, 2450), 1)
  assert.equal(watchHold(h, { ...ok, legs: 66 }, 2700), 0)
})

test('local analysis never implicitly permits retargeting; do not invent missing poses', () => {
  const frame = frameOf([synthetic(flat(1, 0))], 1, false)
  const next = frameOf([synthetic(flat(1, 0.6))], 1, false)
  const miss = frameOf([], 1, false)
  const clip: Clip = {
    url: 'blob:practice',
    duration: 0.5,
    start: 0,
    stride: 0.125,
    ratio: 1,
    valid: 2,
    frames: [
      { at: 0, frame },
      { at: 0.125, frame: next },
      { at: 0.25, frame: miss },
    ],
  }
  assert.equal(puppet(clip, 0), null)
  assert.equal(puppet({ ...clip, allowPuppet: false }, 0.01), null)
  clip.allowPuppet = true
  const p = puppet(clip, 0.0625)
  assert(p && joints.every((k) => p.p[k].every(Number.isFinite)))
  const xy = interpolateBody(clip, 0.0625)!
  assert(Math.abs(xy.wL[0] - (frame.xy!.wL[0] + next.xy!.wL[0]) / 2) < 1e-8)
  assert.equal(puppet(clip, 0.25), null)
  assert.equal(puppet(clip, 1), null)
  assert.equal(puppet({ ...clip, allowPuppet: false }, 0.0625), null)
})

test('golden overlay anchors to the user and disappears if the frame is uncertain', () => {
  const q = flat(1, 1.72),
    camera = frameOf([synthetic(q, 1.8, true)], 1.8, true)
  const overlay = overlayTarget(camera, q)!
  assert.equal(overlay.ratio, 1.8)
  for (let k of joints)
    assert(Math.hypot(...overlay.xy![k].map((z, i) => z - camera.xy![k][i])) < 1e-7)
  assert.equal(overlayTarget({ ...camera, status: 'uncertain' }, q), null)
  assert.equal(overlayTarget(null, q), null)
  assert.equal(overlayTarget(camera, null), null)
})

test('countdown waits for recent repeated full-body evidence, and clears on loss', () => {
  const p = newPresence()
  assert(!isInFrame(p, 0))
  notePresence(p, true, 300)
  notePresence(p, true, 840)
  assert(!isInFrame(p, 850))
  notePresence(p, true, 982)
  assert(isInFrame(p, 1020))
  assert(!isInFrame(p, 1720))
  notePresence(p, true, 2000)
  assert(!isInFrame(p, 2000))
  for (const t of [2300, 2760]) notePresence(p, true, t)
  notePresence(p, false, 2850)
  assert(!isInFrame(p, 2970))
})

test('practice tip requires repeated evidence, omits ties and stays out of saved history', () => {
  const s = fresh(2),
    good = compare(flat(), flat())
  const cue = { ...good, tip: '左手稍微抬高', mark: ['wL' as Joint], value: 76 }
  for (let k = 0; k < 7; k++) record(s, k < 3 ? cue : good, 1, k * 0.3)
  assert.equal(nextFocus(s), null)
  record(s, cue, 1, 2.2)
  assert.equal(nextFocus(s)!.message, cue.tip)
  assert.equal(nextFocus(s)!.group, 1)
  assert.equal(nextFocus(s)!.count, 4)
  assert(!JSON.stringify(summary(s)).includes(cue.tip))
  for (let k = 0; k < 4; k++) record(s, { ...cue, tip: '手稍微放低' }, 1, 3 + k * 0.3)
  assert.equal(nextFocus(s), null)
  for (let k = 0; k < 5; k++) record(s, cue, 1, 5 + k * 0.3)
  for (let k = 0; k < 20; k++) record(s, null, 0, 7 + k * 0.3)
  assert.equal(summary(s).enough, true)
  assert.equal(nextFocus(s), null)
})

test('aggregate threshold is applied before percentage rounding', () => {
  const a = fresh(1),
    m = compare(flat(), flat())
  for (let k = 0; k < 49; k++) record(a, k < 17 ? m : null, 0, k * 0.3)
  assert(!summary(a).enough)
  record(a, m, 0, 16)
  assert(summary(a).enough)
})

test('seek, pause and offset invalidate in-flight frames; slow results have finite usefulness', () => {
  assert.equal(timingFor(120, true, false), 'discard')
  assert.equal(timingFor(820, true, true), 'discard')
  assert.equal(timingFor(110, false, false), 'current')
  assert.equal(timingFor(830, false, false), 'delayed')
  assert.equal(timingFor(1100, false, true), 'expired')
  assert.equal(timingFor(1501, false, false), 'expired')
  assert.equal(timingFor(NaN, false, false), 'expired')
})
