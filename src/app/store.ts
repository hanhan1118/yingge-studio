import type { Report } from '../motion/compare.ts'
import { type Course } from '../motion/dance.ts'
import { courses } from '../motion/lessons.ts'

export type Page = 'practice' | 'lessons' | 'heritage' | 'history'
export type Settings = {
  count: boolean
  overlay: boolean
  remember: boolean
  volume: number
  mirrorOnly: boolean
  speed: number
}

export type Entry = { id: string; course: number; date: number; stats: Report }
export const defaults: Settings = {
  count: true,
  overlay: true,
  remember: false,
  volume: 0.65,
  mirrorOnly: false,
  speed: 1,
}

const prefix = 'yingge-workshop.1.'
export function readLocal<T>(name: string, initial: T) {
  try {
    const value = localStorage.getItem(prefix + name)
    return value ? (JSON.parse(value) as T) : initial
  } catch {
    return initial
  }
}

export function saveLocal(name: string, x: unknown) {
  try {
    if (x === null) localStorage.removeItem(prefix + name)
    else localStorage.setItem(prefix + name, JSON.stringify(x))
    return true
  } catch {
    return false
  }
}

export const names = ['一', '二', '三', '四', '五', '六']
export const n2 = (v: number) => String(Math.floor(v)).padStart(2, '0')
export function minute(v: number) {
  const s = Math.floor(v + 0.01)
  return n2(s / 60) + ':' + n2(s % 60)
}

export function lengthText(v: number) {
  return minute(Math.round(v))
}

export const speeds = [0.5, 0.75, 1, 1.25]
export function customCourse(duration: number): Course {
  const n = Math.max(1, Math.ceil(duration / 4))
  return {
    ...courses[0],
    name: '授权片段跟练',
    id: 'local',
    level: '本地',
    subtitle: '单人片段',
    bpm: Math.round((n * 120) / duration),
    rounds: 1,
    groups: Array.from({ length: n }, (_, i) => ({
      ...courses[0].groups[0],
      title: '片段 ' + n2(i + 1),
      short: '跟练',
      cue: '跟随片中示范者，方向与画面一致',
      tips: '仅在本页内存中比较十二个关节。教师未完整入镜时，暂停比较。',
    })),
  }
}

export const groupFor = (ci: number, idx: number) => {
  const composed = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 2],
    [2, 0],
    [2, 1],
    [3, 0],
    [3, 2],
    [4, 0],
    [4, 1],
    [4, 2],
    [4, 3],
  ]
  return ci === 5 ? composed[idx] : [ci, idx]
}

export function still(ci: number, group: number, beat?: number) {
  const [k, g] = groupFor(ci, group),
    p = beat ?? (k === 0 && (g === 1 || g === 3) ? 1 : 0)
  return '/xiaobang/' + k + '-' + (g * 2 + p) + '.webp'
}
