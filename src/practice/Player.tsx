import {
  Check,
  ChevronDown,
  Pause,
  Play,
  Repeat2,
  RotateCcw,
  StepBack,
  StepForward,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { lengthText, minute, speeds } from '../app/store'
import { clamp } from '../motion/dance'
import { Rhythm } from './Rhythm'

export type Clock = { epoch: number; time: number; running: boolean; count: number; speed: number }
type Props = {
  duration: number
  tempo: number
  voice: boolean
  speed: number
  volume: number
  onEnd: () => void
  onTick: (sec: number) => void
  loop: number
  span: number
}

export function usePlayer(props: Props) {
  const now = useRef<Clock>({ epoch: 0, time: 0, running: false, count: 0, speed: props.speed })
  const latest = useRef(props)
  latest.current = props
  const drums = useRef(new Rhythm())
  const [display, paint] = useState({ ...now.current })
  const last = useRef(0),
    lastBeat = useRef(-1),
    until = useRef(0),
    lastPaint = useRef(0)
  const tick = useCallback(() => {
    const p = latest.current,
      state = now.current
    let ts = performance.now(),
      dt = (ts - last.current) / 1000
    if (state.count > 0) {
      const left = Math.max(0, Math.ceil((until.current - ts) / 1000))
      if (left !== state.count) {
        state.count = left
        if (left) drums.current.beat(0, true, p.volume)
        else {
          state.epoch++
          state.running = true
          lastBeat.current = -1
        }
        dt = 0
      }
    }
    last.current = ts
    let ended = false
    if (state.running) {
      if (dt > 0 && dt < 1) {
        state.time += dt * state.speed
        p.onTick(dt)
      }
      if (p.loop >= 0) {
        const start = p.loop * p.span,
          end = Math.min((p.loop + 1) * p.span, p.duration)
        if (state.time >= end || state.time < start) {
          state.time = start
          lastBeat.current = -1
        }
      } else if (state.time >= p.duration) {
        state.time = p.duration
        state.running = false
        ended = true
      }
      const k = Math.floor((state.time * p.tempo) / 60)
      if (k !== lastBeat.current && p.voice && !ended && p.volume) {
        lastBeat.current = k
        drums.current.beat(k, false, p.volume)
      }
    }
    if (ts - lastPaint.current > 28 || ended) {
      lastPaint.current = ts
      paint({ ...state })
    }
    if (ended) p.onEnd()
  }, [])
  useEffect(() => {
    if (!display.running && !display.count) return
    let id = 0
    const loop = () => {
      tick()
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [display.running, !!display.count, tick])
  useEffect(() => {
    if (now.current.speed !== props.speed) now.current.epoch++
    now.current.speed = props.speed
    paint({ ...now.current })
  }, [props.speed])
  useEffect(() => () => drums.current.dispose(), [])
  function seek(t: number) {
    const state = now.current
    state.epoch++
    state.time = clamp(t, 0, props.duration)
    last.current = performance.now()
    lastBeat.current = -1
    if (state.time >= props.duration) {
      state.running = false
      state.count = 0
    }
    paint({ ...state })
  }
  const pause = useCallback(() => {
    const state = now.current
    state.epoch++
    state.running = false
    state.count = 0
    paint({ ...state })
  }, [])
  function play(pre = false) {
    const state = now.current
    state.epoch++
    if (state.time >= props.duration - 0.015) state.time = 0
    if (props.volume) void drums.current.unlock()
    last.current = performance.now()
    lastBeat.current = -1
    if (pre) {
      state.count = 3
      until.current = last.current + 3000
      if (props.volume) drums.current.beat(0, true, props.volume)
    } else state.running = true
    paint({ ...state })
  }
  return { now, display, play, pause, seek, drums }
}

type ControlsProps = {
  waiting?: boolean
  clock: Clock
  toggle: () => void
  seek: (time: number) => void
  duration: number
  speed: (v: number) => void
  volume: () => void
  muted: boolean
  loop: boolean
  setLoop: () => void
  step: (d: number) => void
  clip: boolean
}

export function Controls({
  waiting,
  clock,
  toggle,
  seek,
  duration,
  speed,
  volume,
  muted,
  loop,
  setLoop,
  step,
  clip,
}: ControlsProps) {
  const [menu, setMenu] = useState(false),
    box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setMenu(false)
    }
    document.addEventListener('pointerdown', f)
    return () => document.removeEventListener('pointerdown', f)
  }, [])
  const playing = !!(clock.running || clock.count || waiting),
    ended = clock.time >= duration
  const label = waiting
    ? '取消等待'
    : clock.count
      ? '取消倒计时'
      : playing
        ? '暂停'
        : ended
          ? '重新播放'
          : '播放示范'
  return (
    <div className="control-bar">
      <button className="play" aria-label={label} title={label + ' · 空格键'} onClick={toggle}>
        {playing ? (
          <Pause size={20} fill="currentColor" />
        ) : ended ? (
          <RotateCcw size={20} />
        ) : (
          <Play size={20} fill="currentColor" />
        )}
      </button>
      <button className="tool step" title="上一拍" aria-label="上一拍" onClick={() => step(-1)}>
        <StepBack size={17} fill="currentColor" />
      </button>
      <button className="tool step" title="下一拍" aria-label="下一拍" onClick={() => step(1)}>
        <StepForward size={17} fill="currentColor" />
      </button>
      <span className="times">
        <strong>{ended ? lengthText(duration) : minute(clock.time)}</strong>
        <i>/</i>
        <span>{lengthText(duration)}</span>
      </span>
      <input
        type="range"
        className="timeline"
        aria-label="示范进度"
        min="0"
        max={duration}
        value={clock.time}
        step=".001"
        onChange={(e) => seek(+e.currentTarget.value)}
        style={{ '--filled': (clock.time / duration) * 100 + '%' } as React.CSSProperties}
      />
      <div
        ref={box}
        className="speed-menu"
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.stopPropagation()
            setMenu(false)
          }
        }}
      >
        <button
          className="tool speed"
          aria-haspopup="menu"
          aria-expanded={menu}
          title="调整速度"
          aria-label="调整速度"
          onClick={() => setMenu(!menu)}
        >
          {clock.speed === 1 ? '1.0' : clock.speed}×<ChevronDown size={13} />
        </button>
        {menu && (
          <div className="speed-options popover" role="menu" aria-label="播放速度">
            {speeds.map((n) => (
              <button
                role="menuitemradio"
                aria-checked={n === clock.speed}
                key={n}
                onClick={() => {
                  speed(n)
                  setMenu(false)
                }}
              >
                {n === clock.speed ? <Check size={13} /> : <span />}
                {n === 1 ? '1.0' : n}×
              </button>
            ))}
          </div>
        )}
      </div>
      <button
        className="tool loop"
        aria-label={loop ? '退出分段循环' : '循环当前分段'}
        aria-pressed={loop}
        title={loop ? '退出分段循环' : '循环当前分段'}
        onClick={setLoop}
      >
        <Repeat2 size={20} />
      </button>
      {!clip && (
        <button
          className="tool volume"
          aria-label={muted ? '开启鼓点' : '关闭鼓点'}
          aria-pressed={!muted}
          title={muted ? '开启鼓点' : '关闭鼓点'}
          onClick={volume}
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      )}
    </div>
  )
}
