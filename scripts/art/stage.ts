import { xiaobangStage } from '../../src/avatar/xiaobang'
import { sample, poseOf, type Motion } from '../../src/motion/dance'
import { courses } from '../../src/motion/lessons'
const size = Number(new URLSearchParams(location.search).get('size')) || 800
const canvas = document.querySelector('canvas')!
const stage = xiaobangStage(canvas, size, true)
const greeting: Motion = {
  L: [28, 73, 61, 0.32],
  R: [-38, 8, 32, 0.44],
  low: 0.42,
  shift: -0.27,
  tilt: 5,
  lift: 0.82,
  step: 0,
}
function draw(k: number, beat: number, yaw = 0, quality = 0.94) {
  stage.draw(
    k < 0 ? poseOf(greeting, 0, true) : sample(courses[k], beat, true),
    beat * 0.79 + 0.23,
    yaw,
  )
  return canvas.toDataURL('image/webp', quality).split(',')[1]
}
function sheet(k: number, beat: number, quality = 0.817) {
  const grid = document.createElement('canvas')
  grid.width = 4 * canvas.width
  grid.height = 4 * size
  const ctx = grid.getContext('2d')!
  for (let i = 0; i < 16; i++) {
    const time = beat + i / 16
    stage.draw(sample(courses[k], time, true), time * 0.79 + 0.23)
    ctx.drawImage(canvas, (i % 4) * canvas.width, Math.floor(i / 4) * size)
  }
  const result = grid.toDataURL('image/webp', quality).split(',')[1]
  grid.width = 1
  grid.height = 1
  return result
}
// A relaxed pose for the model sheet only. The lesson and scoring skeletons stay unchanged.
function views() {
  const result = document.createElement('canvas')
  const cell = 760
  result.width = 5 * cell
  result.height = 950
  const ctx = result.getContext('2d')!
  const neutral = poseOf({ ...greeting, low: 0, shift: 0, tilt: 0, lift: 0 }, 0, true)
  for (const [i, angle] of [0, -Math.PI / 5, -Math.PI / 2, Math.PI, 0].entries()) {
    const profile = i === 2
    for (const side of ['L', 'R'] as const) {
      const k = side === 'L' ? -1 : 1
      neutral.m[side] = [-60, -65, profile ? 74 : 28, 0.08]
      neutral.p[`e${side}`] = [0.363 * k, 0.84, profile ? 0.155 : 0.075]
      neutral.p[`w${side}`] = [0.477 * k, profile ? 0.754 : 0.63, profile ? 0.365 + 0.05 * k : 0.15]
      neutral.p[`a${side}`] = [k * 0.207, 0.096, 0.045 * k]
      neutral.p[`k${side}`] = [k * 0.205, 0.384, 0.042]
    }
    stage.draw(neutral, 0, angle)
    const width = size * (i === 4 ? 0.492 : 0.721)
    const height = width * 1.25
    ctx.drawImage(
      canvas,
      (canvas.width - width) / 2,
      size * (i === 4 ? 0.012 : 0.041),
      width,
      height,
      cell * i,
      0,
      cell,
      950,
    )
  }
  return result.toDataURL('image/webp', 0.96).split(',')[1]
}
Object.assign(window, { draw, sheet, views, ready: true })
