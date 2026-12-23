import {
  AlertCircle,
  AudioLines,
  Blend,
  CameraOff,
  ChevronRight,
  Clapperboard,
  Eye,
  EyeOff,
  Info,
  LockKeyhole,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  UserRound,
  Video,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Settings } from '../app/store'
import { absence, overlayTarget, type Flat, type Frame, type Match } from '../motion/compare'
import { timingFor } from '../motion/timing'
import { Bones, Figure } from '../ui/Art'
import { cameraMessage, eventOnce, LocalVision } from '../vision/media'

import type { Input } from '../app/types'

type Props = {
  input: Input
  setInput: (value: Input) => void
  settings: Settings
  setOverlay: (v: boolean) => void
  clock: () => { epoch?: number; time: number; running: boolean; speed: number }
  onFrame: (f: Frame, t: number) => Match | null
  onReady: (ok: boolean, detector?: boolean) => void
  samplePath?: string | null
  sampleBpm?: number
  sampleDuration?: number
  drill?: boolean
  goalAt?: (t: number) => Flat | null
  running: boolean
  feedback: boolean
  info: () => void
  fullscreen: boolean
  compact?: boolean
}

export function CameraPanel(props: Props) {
  const { input, setInput, settings, onReady, running, feedback } = props
  const v = useRef<HTMLVideoElement>(null),
    delayedView = useRef<HTMLCanvasElement>(null)
  const [target, setTarget] = useState<Flat | null>(null)
  const [lag, setLag] = useState(false),
    [freeze, setFreeze] = useState(false)
  const latest = useRef(props)
  latest.current = props
  const outOfSync = useRef(false)
  const [status, setStatus] = useState(''),
    [error, setError] = useState(''),
    [trial, retry] = useState(0)
  const [frame, setFrame] = useState<Frame | null>(null),
    [match, setMatch] = useState<Match | null>(null)
  const [guide, setGuide] = useState(false),
    [offset, shift] = useState(false)
  const [hide, setHide] = useState(settings.mirrorOnly)
  const masked = useRef(hide)
  masked.current = hide
  const [noStats, setNoStats] = useState(false)
  const [timing, setTiming] = useState(false)
  const live = input === 'camera',
    sample = input === 'sample',
    active = input !== 'off'
  useEffect(() => {
    setHide(settings.mirrorOnly)
  }, [settings.mirrorOnly])
  useEffect(() => {
    const n = v.current,
      ctrl = new AbortController(),
      signal = ctrl.signal
    let raf = 0,
      stream: MediaStream | undefined,
      busy = false,
      previous = -1,
      previousSeek = -1,
      lastWall = 0
    let engine: LocalVision | undefined,
      exited = false
    const still = delayedView.current
    // Only use a second preview surface on slow devices. Clear the in-memory
    // canvases when leaving the page and after returning to live comparison.
    const scratch = document.createElement('canvas')
    let needPreview = false,
      lastEpoch: number | undefined,
      wasShifted = false
    function erase() {
      scratch.width = scratch.height = 1
      if (still) still.width = still.height = 1
    }
    setLag(false)
    setFreeze(false)
    setTarget(null)
    let smoothed = 0,
      good = 0,
      tipAt = 0,
      prevTip: Match | null = null,
      firstFrame = true
    setMatch(null)
    setFrame(null)
    setError('')
    setNoStats(false)
    setTiming(false)
    setGuide(false)
    shift(false)
    outOfSync.current = false
    const backup = () => {
      if (document.hidden && live) clean()
    }
    const clean = () => {
      if (exited) return
      exited = true
      ctrl.abort()
      window.removeEventListener('pagehide', clean)
      document.removeEventListener('visibilitychange', backup)
      cancelAnimationFrame(raf)
      erase()
      stream?.getTracks().forEach((tr) => {
        tr.onended = null
        tr.stop()
      })
      engine?.close()
      if (n) {
        n.pause()
        n.srcObject = null
        n.removeAttribute('src')
        n.load()
      }
    }
    const fail = (m: string) => {
      if (!exited) {
        clean()
        setError(m)
        setFrame(null)
        setMatch(null)
        setStatus('')
        latest.current.onReady(false)
      }
    }
    const noVision = () => {
      if (exited) return
      erase()
      setFreeze(false)
      setLag(false)
      setNoStats(true)
      setStatus('')
      setFrame(null)
      setMatch(null)
      engine?.close()
      engine = undefined
      firstFrame = false
      latest.current.onReady(true, false)
    }
    const read = async (now: number, reference: number) => {
      busy = true
      lastWall = now
      const epoch = latest.current.clock().epoch,
        shifted = outOfSync.current
      if (lastEpoch !== epoch || shifted !== wasShifted) {
        good = 0
        prevTip = null
        lastEpoch = epoch
        wasShifted = shifted
        setMatch(null)
        setFreeze(false)
      }
      const capture =
        needPreview &&
        still &&
        latest.current.settings.overlay &&
        !masked.current &&
        latest.current.feedback
      if (capture) {
        const scale = Math.min(1, 640 / Math.max(n!.videoWidth, n!.videoHeight))
        const w = Math.round(n!.videoWidth * scale),
          h = Math.round(n!.videoHeight * scale)
        if (scratch.width !== w || scratch.height !== h) {
          scratch.width = w
          scratch.height = h
        }
        scratch.getContext('2d', { alpha: false })?.drawImage(n!, 0, 0, w, h)
      }
      try {
        const frame = await engine!.read(n!, live)
        if (exited) return
        const ms = performance.now() - now
        const age = timingFor(
          ms,
          epoch !== latest.current.clock().epoch || shifted !== outOfSync.current,
          !!latest.current.drill,
        )
        if (age === 'discard') {
          previous = -1
          setMatch(null)
          setFreeze(false)
          return
        }
        const stale = age === 'expired',
          slow = age === 'delayed'
        const waiting: Frame = { status: 'uncertain', xy: null, ratio: frame.ratio, hidden: [] }
        const useStill = !!(
          slow &&
          capture &&
          still &&
          !masked.current &&
          latest.current.settings.overlay &&
          frame.status === 'one'
        )
        if (useStill && still) {
          if (still.width !== scratch.width || still.height !== scratch.height) {
            still.width = scratch.width
            still.height = scratch.height
          }
          still.getContext('2d', { alpha: false })?.drawImage(scratch, 0, 0)
        } else if (needPreview) erase()
        needPreview = slow
        setFreeze(useStill)
        setLag(slow)
        setTiming(stale)
        setFrame(stale ? waiting : frame)
        setTarget(stale ? null : (latest.current.goalAt?.(reference) ?? null))
        if (firstFrame) {
          firstFrame = false
          setStatus('')
          latest.current.onReady(true)
          if (!latest.current.clock().running || latest.current.clock().epoch !== epoch) {
            previous = -1
            return
          }
        }
        const result = latest.current.onFrame(stale ? waiting : frame, reference)
        if (result && !stale && frame.status === 'one') {
          smoothed = good ? smoothed * 0.57 + result.value * 0.43 : result.value
          good++
          if (!prevTip || now - tipAt > 930) {
            prevTip = result
            tipAt = now
          }
          setMatch({ ...prevTip, value: Math.round(smoothed) })
        } else {
          good = 0
          prevTip = null
          setMatch(null)
        }
      } catch {
        if (!exited) noVision()
      } finally {
        busy = false
      }
    }
    const loop = () => {
      const now = performance.now()
      if (exited || !n) return
      raf = requestAnimationFrame(loop)
      if (document.hidden) return
      const { time, running, speed } = latest.current.clock()
      let target = time
      if (sample && n.duration) {
        const skew = outOfSync.current ? 60 / (latest.current.sampleBpm || 72) : 0
        const exact = latest.current.sampleDuration || n.duration,
          ratio = n.duration / exact
        const desired = ((time + skew) % exact) * ratio
        if (
          Math.abs(n.currentTime - desired) > (running ? 0.165 : 0.024) &&
          !n.seeking &&
          Math.abs(previousSeek - desired) > 0.001
        ) {
          n.currentTime = desired
          previousSeek = desired
        }
        if (Math.abs(n.playbackRate - speed * ratio) > 0.0001) n.playbackRate = speed * ratio
        if (!running && !n.paused) n.pause()
        if (running && n.paused) n.play().catch(() => {})
        target = time
      }
      if (
        !engine ||
        n.seeking ||
        busy ||
        n.readyState < 2 ||
        now - lastWall < (latest.current.drill ? 105 : 67) ||
        (!(sample && latest.current.drill) && Math.abs(n.currentTime - previous) < 0.006)
      )
        return
      previous = n.currentTime
      void read(now, target)
    }
    if (!n || !active) {
      setStatus('')
      return clean
    }
    window.addEventListener('pagehide', clean)
    document.addEventListener('visibilitychange', backup)
    ;(async () => {
      try {
        n.muted = true
        n.playsInline = true
        if (live) {
          setStatus('请允许浏览器使用摄像头')
          if (!navigator.mediaDevices?.getUserMedia) throw Error()
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: 'user' },
              width: { ideal: 960 },
              height: { ideal: 720 },
              frameRate: { ideal: 25, max: 30 },
            },
            audio: false,
          })
          if (exited) {
            stream.getTracks().forEach((track) => track.stop())
            return
          }
          stream
            .getVideoTracks()
            .forEach((track) => (track.onended = () => fail('摄像头连接中断，请重新开启。')))
          n.srcObject = stream
          await n.play()
        } else {
          setStatus('正在打开原创样例')
          const loaded = eventOnce(n, 'loadeddata', signal, 26000)
          n.loop = true
          n.preload = 'auto'
          n.src = latest.current.samplePath || '/practice.mp4'
          n.load()
          await loaded
        }
      } catch (e) {
        if (!exited)
          fail(live ? cameraMessage(e) : '样例暂时无法播放，请重试或换用支持 MP4 的浏览器。')
        return
      }
      if (exited) return
      setStatus('正在加载本机识别模型')
      engine = new LocalVision()
      try {
        await engine.init()
      } catch {
        if (exited) return
        noVision()
      }
      if (exited) return
      if (engine) setStatus('正在寻找身体关键点')
      raf = requestAnimationFrame(loop)
    })()
    return clean
  }, [input, trial])
  const close = () => {
    setInput('off')
  }
  const frozen = freeze && !hide && settings.overlay
  const overlay =
    settings.overlay && (!lag || frozen || hide || frame?.status !== 'one' || !feedback)
  const aligned =
    (guide || props.drill) && feedback && overlay ? overlayTarget(frame, target) : null
  const turnOn = (s: Input) => {
    setInput(s)
  }
  const paused = !running && feedback
  const ready = frame?.status === 'one'
  let cue = noStats
    ? '识别模型不可用，可继续照镜练习'
    : timing
      ? '识别较慢，正在重新同步'
      : frame && !ready
        ? absence[frame.status as Exclude<Frame['status'], 'one'>]
        : !feedback
          ? '镜像已开启，根据原课自行观察'
          : paused
            ? '已就位，按播放键开始跟练'
            : props.drill && match && !match.mark.length
              ? '很接近，保持舒适的姿势'
              : match?.tip || '等待清晰的示范画面'
  return (
    <section
      className={'camera-panel panel' + (active ? ' is-on' : '') + (error ? ' has-error' : '')}
      aria-label="我的跟练"
    >
      <div className="camera-main">
        <div className="camera-heading">
          <span className="preview-label">
            <UserRound size={18} strokeWidth={2.1} />
            {sample ? '样例体验' : '我的跟练'}
          </span>
          {active ? (
            <div className="camera-actions">
              {!error && (
                <>
                  {feedback && !props.drill && !noStats && (
                    <button
                      aria-label="叠加参考骨架"
                      title="叠加参考骨架"
                      aria-pressed={guide}
                      onClick={() => {
                        if (!guide) props.setOverlay(true)
                        setGuide((x) => !x)
                      }}
                    >
                      <Blend size={17} />
                    </button>
                  )}
                  <button
                    aria-label={hide ? '显示画面' : '隐藏画面，仅看骨架'}
                    title={hide ? '显示画面' : '隐藏画面，仅看骨架'}
                    onClick={() => {
                      if (!hide) props.setOverlay(true)
                      setHide((v) => !v)
                    }}
                  >
                    {hide ? <Eye size={17} /> : <EyeOff size={17} />}
                  </button>
                  <button
                    aria-pressed={settings.overlay}
                    title="显示关节点"
                    aria-label="显示关节点"
                    onClick={() => {
                      if (settings.overlay) {
                        setHide(false)
                        setGuide(false)
                      }
                      props.setOverlay(!settings.overlay)
                    }}
                  >
                    <ScanLine size={18} />
                  </button>
                </>
              )}
              <button
                onClick={close}
                aria-label={live ? '关闭摄像头' : '退出样例'}
                title={live ? '关闭摄像头' : '退出样例'}
              >
                {live ? <CameraOff size={18} /> : <X size={18} />}
              </button>
            </div>
          ) : (
            <span className="camera-off">
              <i />
              未开启
            </span>
          )}
        </div>
        {!active ? (
          <div className="camera-gate">
            <Figure />
            <button className="primary open-camera" onClick={() => turnOn('camera')}>
              <Video strokeWidth={2} size={21} />
              开启摄像头
            </button>
            {props.samplePath !== null ? (
              <button className="text-button try" onClick={() => turnOn('sample')}>
                <Clapperboard size={15} />
                {props.compact ? '体验原创样例' : '用样例体验'}
                <ChevronRight size={15} />
              </button>
            ) : (
              <span className="camera-authorized">对照本机示范</span>
            )}
          </div>
        ) : (
          <>
            <video
              ref={v}
              muted
              playsInline
              disablePictureInPicture
              controls={false}
              className={'camera-video' + (live ? ' reflect' : '') + (hide ? ' ghosted' : '')}
              aria-label={live ? '本机摄像头镜像' : '原创三维示例视频'}
            />
            <canvas
              ref={delayedView}
              aria-hidden="true"
              className={'camera-video' + (live ? ' reflect' : '')}
              style={{ display: frozen ? 'block' : 'none' }}
            />
            {aligned && (
              <div className="goal-trace">
                <Bones frame={aligned} ghost />
              </div>
            )}
            {overlay && <Bones frame={frame} mark={running ? match?.mark : undefined} />}
            {error && (
              <div className="camera-error">
                <AlertCircle size={29} />
                <strong>{live ? '摄像头暂不可用' : '样例打开失败'}</strong>
                <p>{error}</p>
                <div>
                  <button
                    className="secondary"
                    onClick={() => {
                      onReady(false)
                      retry((i) => i + 1)
                    }}
                  >
                    <RefreshCw size={15} />
                    重试
                  </button>
                  <button
                    className="primary"
                    onClick={() => turnOn(live && props.samplePath !== null ? 'sample' : 'off')}
                  >
                    {live && props.samplePath !== null ? '体验样例' : '返回'}
                  </button>
                </div>
              </div>
            )}
            {status && !error && (
              <div className="processing">
                <i className="spin" />
                {status}
              </div>
            )}
            {!status && !error && (guide || props.drill) && settings.overlay && (
              <span className="legend">
                <i />
                参考
                <i />
                自己
              </span>
            )}
            {!status && !error && sample && (
              <button
                className="delay-button"
                aria-pressed={offset}
                onClick={() => {
                  shift((v) => !v)
                  outOfSync.current = !outOfSync.current
                  setMatch(null)
                }}
                title="对比原时间和错开一拍的样例"
              >
                <AudioLines size={14} />
                {offset ? '恢复同步' : '试试错开一拍'}
              </button>
            )}
            {!status && !error && (
              <div className="cam-layer">
                {ready && match && running && feedback ? (
                  <button className="stat-tag" onClick={props.info}>
                    <b>{match.value}</b>
                    <span>姿态相似度</span>
                    <Info size={14} />
                  </button>
                ) : (
                  <span className="cam-state">
                    <i className={ready ? 'ok' : ''} />
                    {noStats ? '仅镜像' : ready ? '全身入镜' : '调整站位'}
                  </span>
                )}
                <span className="sample-warning">
                  {sample
                    ? offset
                      ? '错拍样例 · 不计记录'
                      : '合成样例 · 不计记录'
                    : hide
                      ? '本机识别 · 已隐藏画面'
                      : '镜像 · 本机处理'}
                </span>
              </div>
            )}
          </>
        )}
      </div>
      <div className="camera-foot">
        {!active || error || status ? (
          <span>
            <LockKeyhole size={15} />
            画面仅在本机处理，不上传、不录像
          </span>
        ) : (
          <button onClick={props.info} className={'feedback ' + (!ready ? 'wait' : '')}>
            <ShieldCheck size={19} />
            <span>
              {lag && feedback && ready && !paused ? '延迟反馈 · ' : ''}
              {cue}
            </span>
            <Info size={15} />
          </button>
        )}
      </div>
    </section>
  )
}
