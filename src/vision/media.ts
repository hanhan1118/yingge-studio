import { frameOf, type Clip, type Frame, type Marker } from '../motion/compare.ts'
import type { Detected, createEstimator } from './inference'

export const abortError = () => new DOMException('操作已取消', 'AbortError')
export function eventOnce(
  el: HTMLMediaElement,
  name: keyof HTMLMediaElementEventMap,
  signal: AbortSignal,
  timeout = 14000,
) {
  return new Promise<void>((done, fail) => {
    if (signal.aborted) {
      fail(abortError())
      return
    }
    const ok = () => {
      release()
      done()
    }
    const stop = () => {
      release()
      fail(abortError())
    }
    const err = () => {
      release()
      fail(Error('未能读取视频。请改用可播放的 MP4 短片。'))
    }
    const timer = setTimeout(err, timeout)
    function release() {
      clearTimeout(timer)
      el.removeEventListener(name, ok)
      el.removeEventListener('error', err)
      signal.removeEventListener('abort', stop)
    }
    el.addEventListener(name, ok)
    el.addEventListener('error', err)
    signal.addEventListener('abort', stop)
  })
}

export class LocalVision {
  private worker?: Worker
  private paths: string[] = []
  private direct?: Awaited<ReturnType<typeof createEstimator>>
  private fail?: (e: Error) => void
  private destroyed = false
  private timer = 0
  private canvas?: HTMLCanvasElement
  private async ask(action: 'init' | 'infer', image?: ImageBitmap) {
    if (this.destroyed || !this.worker) {
      image?.close()
      throw abortError()
    }
    const worker = this.worker
    return new Promise<Detected>((done, fail) => {
      this.fail = fail
      const stop = (msg: string) => {
        clearTimeout(this.timer)
        this.fail = undefined
        fail(Error(msg))
      }
      this.timer = window.setTimeout(() => stop('识别超时'), action === 'init' ? 65000 : 15000)
      worker.onerror = (e) => {
        e.preventDefault()
        stop(e.message || '识别线程启动失败')
      }
      worker.onmessage = ({ data }) => {
        clearTimeout(this.timer)
        this.fail = undefined
        if (data.error) fail(Error(data.error))
        else done(data.people || [])
      }
      worker.postMessage({ action, time: performance.now(), image }, image ? [image] : [])
    })
  }
  private async fallback() {
    this.worker?.terminate()
    this.worker = undefined
    if (this.destroyed) throw abortError()
    while (this.paths.length) {
      try {
        this.worker = new Worker(this.paths.shift()!)
        await this.ask('init')
        if (this.destroyed) throw abortError()
        return
      } catch {
        clearTimeout(this.timer)
        this.worker?.terminate()
        this.worker = undefined
        if (this.destroyed) throw abortError()
      }
    }
    const { createEstimator } = await import('./inference')
    if (this.destroyed) throw abortError()
    const model = await createEstimator()
    if (this.destroyed) {
      model.close()
      throw abortError()
    }
    this.direct = model
  }
  async init() {
    if (this.destroyed) throw abortError()
    if (
      typeof Worker !== 'undefined' &&
      typeof createImageBitmap !== 'undefined' &&
      typeof OffscreenCanvas !== 'undefined'
    ) {
      const task = '/vision/runner.js',
        cpu = '/vision/cpu-runner.js'
      // In some Gecko environments there is no working WebGL canvas for MediaPipe.
      // Keep both paths available, including profiles with graphics acceleration disabled.
      this.paths = /Firefox\//.test(navigator.userAgent) ? [cpu, task] : [task, cpu]
    }
    await this.fallback()
  }
  async read(video: HTMLVideoElement, mirror: boolean): Promise<Frame> {
    if (this.destroyed) throw abortError()
    if (video.readyState < 2 || !video.videoWidth) throw Error('视频尚未就绪')
    const ratio = video.videoWidth / video.videoHeight
    let source: HTMLCanvasElement | HTMLVideoElement = video
    if (Math.max(video.videoWidth, video.videoHeight) > 864) {
      this.canvas ??= document.createElement('canvas')
      const down = 864 / Math.max(video.videoWidth, video.videoHeight)
      const width = Math.round(video.videoWidth * down),
        height = Math.round(video.videoHeight * down)
      if (this.canvas.width !== width || this.canvas.height !== height) {
        this.canvas.width = width
        this.canvas.height = height
      }
      this.canvas.getContext('2d', { alpha: false })!.drawImage(video, 0, 0, width, height)
      source = this.canvas
    }
    while (this.worker) {
      try {
        return frameOf(await this.ask('infer', await createImageBitmap(source)), ratio, mirror)
      } catch {
        clearTimeout(this.timer)
        if (this.destroyed) throw abortError()
        await this.fallback()
      }
    }
    if (this.destroyed || !this.direct) throw abortError()
    return frameOf(this.direct.infer(source, performance.now()), ratio, mirror)
  }
  close() {
    this.destroyed = true
    clearTimeout(this.timer)
    this.fail?.(abortError())
    this.worker?.terminate()
    this.worker = undefined
    this.direct?.close()
    this.direct = undefined
    if (this.canvas) this.canvas.width = this.canvas.height = 1
    this.canvas = undefined
  }
}

export async function indexVideo(
  v: HTMLVideoElement,
  url: string,
  start: number,
  duration: number,
  signal: AbortSignal,
  progress: (x: number) => void,
) {
  // WebKit may report readyState=4 on a detached video but return a blank bitmap.
  // Reuse the mounted, muted preview. The learner can also see which frames are being analyzed.
  if (!v.isConnected || v.getAttribute('src') !== url) throw Error('示范尚未就绪，请重新打开片段。')
  v.pause()
  v.muted = true
  v.playsInline = true
  v.preload = 'auto'
  const engine = new LocalVision()
  const stop = () => engine.close()
  signal.addEventListener('abort', stop)
  try {
    if (v.seeking) await eventOnce(v, 'seeked', signal)
    if (v.readyState < 2) await eventOnce(v, 'loadeddata', signal)
    if (
      !Number.isFinite(v.duration) ||
      !v.videoWidth ||
      start < 0 ||
      duration < 1.5 ||
      duration > 30.01 ||
      start + duration > v.duration + 0.05
    )
      throw Error('请截取 1.5 至 30 秒的片段')
    if (signal.aborted) throw abortError()
    await engine.init()
    const frames: Marker[] = [],
      steps = Math.ceil(duration * 8),
      stride = duration / steps
    for (let i = 0; i < steps; i++) {
      if (signal.aborted) throw abortError()
      const at = i * stride,
        target = Math.min(v.duration - 0.005, start + at + 0.008)
      if (Math.abs(v.currentTime - target) > 0.002) {
        const got = eventOnce(v, 'seeked', signal, 8000)
        v.currentTime = target
        await got
      }
      if (Math.abs(target - v.currentTime) > 0.05)
        throw Error('该视频无法准确定位，请换用本机 MP4 文件')
      const frame = await engine.read(v, false)
      if (signal.aborted) throw abortError()
      frames.push({ at, frame })
      progress((i + 1) / steps)
    }
    if (frames.some((m) => m.frame.status === 'several'))
      throw Error('识别到多人，请选用只有一位示范者的授权片段')
    const valid = frames.filter((f) => f.frame.status === 'one').length
    if (valid < steps * 0.55) throw Error('可见的全身画面不足 55%，请用正面单人、光线均匀的片段')
    return {
      url,
      start,
      duration,
      frames,
      ratio: v.videoWidth / v.videoHeight,
      stride,
      valid,
    } as Clip
  } finally {
    signal.removeEventListener('abort', stop)
    engine.close()
    if (!signal.aborted && v.isConnected && v.readyState >= 1) {
      try {
        v.currentTime = start
      } catch {}
    }
  }
}

export function cameraMessage(error: unknown) {
  if (!window.isSecureContext) return '摄像头需要 HTTPS 或 localhost。请在浏览器中打开安全链接。'
  if (!navigator.mediaDevices?.getUserMedia)
    return '当前浏览器无法打开摄像头，请用 Chrome 或 Safari 单独打开页面。'
  switch ((error as Error)?.name) {
    case 'NotFoundError':
      return '没有找到摄像头。请连接设备，或先体验原创样例。'
    case 'NotAllowedError':
      return '摄像头权限未开启。请单独打开页面，在浏览器的网站设置中允许摄像头。'
    case 'NotReadableError':
      return '摄像头可能正被其他应用使用。请关闭后重试。'
    default:
      return '摄像头连接失败。请检查权限与设备，或先用样例练习。'
  }
}
