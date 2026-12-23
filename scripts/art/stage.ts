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
Object.assign(window, { draw, sheet, ready: true })
