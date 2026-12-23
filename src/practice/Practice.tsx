import {
  ArrowUpRight,
  AudioLines,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock3,
  Eye,
  EyeOff,
  Layers3,
  Lightbulb,
  ListMusic,
  Maximize2,
  Minimize2,
  Play,
  Repeat2,
  Rotate3d,
  ScanLine,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { customCourse, lengthText, minute, names, still } from '../app/store'
import { Anatomy, Angle, Avatar, Puppet, warm } from '../avatar/Avatar'
import {
  atClip,
  compare,
  flatten,
  fresh,
  judge,
  nextFocus,
  record,
  summary,
  type Frame,
  type Report,
} from '../motion/compare'
import { clamp, sample, seconds } from '../motion/dance'
import { holdAt, isInFrame, newPresence, notePresence, watchHold, type Hold } from '../motion/hold'
import { courses } from '../motion/lessons'
import { Drum, Ornament } from '../ui/Art'
import { CameraPanel } from './Camera'
import { Controls, usePlayer } from './Player'

import type { Input, PracticeProps as Props } from '../app/types'
import { Result } from './Result'
import { TeacherVideo } from './TeacherVideo'

export function Practice(props: Props) {
  const { course: ci, clip, prefs, patch, modal, toast, panel } = props
  const c = clip ? customCourse(clip.duration) : courses[ci]
  const groups = c.groups.length,
    duration = clip?.duration ?? seconds(c),
    span = duration / (groups * c.rounds),
    tempo = 120 / span
  const [input, setMode] = useState<Input>(props.initial),
    [loading, setLoading] = useState(props.initial !== 'off')
  const [loop, setLoop] = useState(props.segment ?? -1),
    [cover, setCover] = useState(!clip && props.segment === undefined)
  const [yaw, setYaw] = useState<number | null>(null),
    [anatomy, changeMode] = useState(false)
  const [puppet, reenact] = useState(false)
  const [full, setFull] = useState(false),
    [hidden, setHidden] = useState(false)
  const [report, setReport] = useState<Report | null>(null),
    [reportInput, setReportInput] = useState<Input>('off')
  const evidence = useRef(fresh(groups)),
    stage = useRef<HTMLDivElement>(null),
    auto = useRef(false)
  const [waiting, setWait] = useState(false)
  const armed = useRef(false),
    presence = useRef(newPresence()),
    visionOk = useRef(false)
  function arm(value: boolean) {
    armed.current = value
    setWait(value)
  }
  const saved = useRef(false),
    led = useRef(false)
  const lastVolume = useRef(0.65)
  const hold = useRef<Hold | null>(null)
  const [fill, setFill] = useState(0),
    [drill, toggleHold] = useState(false)
  function endHold() {
    hold.current = null
    setFill(0)
    toggleHold(false)
  }
  function choosePose(b: number, passed = new Set<number>()) {
    const pos = clamp(b, 0, groups * 2 - 1)
    hold.current = holdAt(pos, passed, performance.now())
    setFill(0)
    setBlock(Math.floor(pos / 8))
    setCover(false)
    seek(pos * span * 0.5)
    warm(ci, pos)
  }
  function startHold() {
    if (hold.current) {
      endHold()
      return
    }
    if (clip || loading || input === 'off') return
    arm(false)
    pause()
    setLoop(-1)
    setYaw(null)
    auto.current = false
    if (prefs.volume) void drums.current.unlock()
    toggleHold(true)
    resetEvidence()
    choosePose(0)
    toast('对照金色骨架，接近后保持 0.7 秒即可换拍')
  }
  function advanceHold(ok = false) {
    const h = hold.current
    if (!h) return
    if (ok) {
      h.passed.add(h.beat)
      if (prefs.volume) drums.current.beat(0, false, prefs.volume)
    }
    if (h.beat + 1 >= groups * 2) {
      const n = h.passed.size
      endHold()
      setInput('off')
      setFull(false)
      toast('定格练习结束 · ' + n + ' / ' + groups * 2 + ' 拍达到保持条件')
      return
    }
    choosePose(h.beat + 1, h.passed)
  }
  const config = {
    duration,
    tempo,
    voice: !clip,
    speed: prefs.speed,
    volume: prefs.volume,
    loop,
    span,
    onTick: (dt: number) => {
      evidence.current.elapsed += dt
    },
    onEnd: () => {
      const data = summary(evidence.current)
      setReportInput(input)
      setReport(data)
      modal('report')
      setFull(false)
      if (
        !saved.current &&
        input === 'camera' &&
        prefs.remember &&
        !clip &&
        data.enough &&
        data.elapsed >= 3
      ) {
        saved.current = props.save({
          id: crypto.randomUUID?.() ?? String(Date.now()),
          course: ci,
          date: Date.now(),
          stats: data,
        })
      }
      if (input !== 'off') {
        auto.current = false
        setMode('off')
        setLoading(false)
        led.current = false
      }
    },
  }
  const { now, display: clock, pause, seek, play, drums } = usePlayer(config)
  const beat = clamp((clock.time / span) * 2 + 1e-8, 0, groups * c.rounds * 2 - 0.0001)
  const idx = Math.floor(beat / 2) % groups,
    group = c.groups[idx],
    round = Math.floor(beat / (groups * 2))
  const showing = !cover || clock.running || !!clock.count,
    excerpt = clip !== null
  const [block, setBlock] = useState(Math.floor(idx / 4))
  const batch = clock.running ? Math.floor(idx / 4) : block
  function resetEvidence() {
    saved.current = false
    evidence.current = fresh(groups)
  }
  function jump(t: number) {
    if (armed.current) arm(false)
    if (hold.current) {
      choosePose(Math.round((2 * t) / span) % (2 * groups), hold.current.passed)
      return
    }
    setCover(false)
    if (t >= duration && now.current.running) t = duration - 0.02
    const next = Math.floor(Math.min(t, duration - 0.001) / span) % groups
    setBlock(Math.max(0, Math.floor(next / 4)))
    if (loop >= 0 && next !== loop) setLoop(next)
    if (loop >= 0 && t >= groups * span) t %= groups * span
    if (!clip) warm(ci, (t / span) * 2)
    seek(t)
  }
  function select(i: number, repeat = false) {
    if (repeat) setLoop(i)
    if (clock.count) pause()
    const cycle = clock.time >= duration || repeat || loop >= 0 ? 0 : round
    jump((cycle * groups + i) * span)
  }
  function startTimed(count: boolean, visibleCheck = visionOk.current) {
    if (count && visibleCheck && !isInFrame(presence.current, performance.now())) {
      if (prefs.volume) void drums.current.unlock()
      arm(true)
    } else play(count)
  }
  function begin() {
    if (armed.current) {
      arm(false)
      led.current = false
      return
    }
    if (hold.current) {
      endHold()
      return
    }
    if (now.current.count || now.current.running) {
      pause()
      return
    }
    if (loading && input !== 'off') {
      auto.current = true
      toast('准备好后会自动播放示范')
      return
    }
    if (now.current.time >= duration - 0.015 || saved.current) {
      resetEvidence()
      jump(loop >= 0 ? loop * span : 0)
    }
    setCover(false)
    if (!clip) warm(ci, (now.current.time / span) * 2)
    const count = input === 'camera' && prefs.count && (!led.current || clock.time < 0.01)
    led.current = true
    startTimed(count)
  }
  function setInput(next: Input) {
    arm(false)
    presence.current = newPresence()
    visionOk.current = false
    if (hold.current) endHold()
    auto.current = false
    if (next === 'sample' && clip) return
    pause()
    resetEvidence()
    led.current = false
    setMode(next)
    setLoading(next !== 'off')
    if (next === 'sample') {
      auto.current = true
      setLoop(-1)
      jump(0)
      if (prefs.volume) void drums.current.unlock()
    }
    if (next === 'camera') {
      setCover(false)
      if (clock.time >= duration) jump(0)
    }
  }
  function handleFrame(f: Frame, t: number) {
    if (input === 'camera') {
      const time = performance.now()
      notePresence(presence.current, f.status === 'one' && !!f.xy, time)
      if (armed.current) {
        if (!panel && !document.hidden && isInFrame(presence.current, time)) {
          arm(false)
          led.current = true
          play(true)
        }
        return null
      }
    }
    if (panel || now.current.count || now.current.time >= duration) return null
    const h = hold.current
    if (h) {
      if (Math.abs(t - now.current.time) > 0.065) return null
      const at = h.beat
      const match =
        f.status === 'one' && f.xy
          ? compare(f.xy, flatten(sample(c, at).p), c.groups[Math.floor(at / 2)].check)
          : null
      const value = watchHold(h, match, performance.now())
      setFill(value)
      if (value >= 1) advanceHold(true)
      return match
    }
    const v = f.status === 'one' && f.xy ? judge(f.xy, c, t, clip, duration) : null
    if (now.current.running && t >= 0 && t < duration)
      record(evidence.current, v, Math.floor(t / span) % groups, t)
    return v
  }
  useEffect(() => {
    if (props.initial === 'sample') {
      auto.current = true
      setCover(false)
      if (prefs.volume) void drums.current.unlock()
    }
    if (props.segment !== undefined) jump(props.segment * span)
  }, [])
  useEffect(() => {
    if (panel) {
      pause()
      arm(false)
      auto.current = false
    }
  }, [panel])
  useEffect(() => {
    if (!waiting) return
    const timer = window.setTimeout(() => {
      if (armed.current) {
        setInput('off')
        toast('未等到完整身形，摄像头已关闭。可重新开启或直接观看示范。')
      }
    }, 45000)
    return () => window.clearTimeout(timer)
  }, [waiting])
  useEffect(() => {
    const state = () => {
      if (document.hidden) {
        pause()
        auto.current = false
        if (input === 'camera') {
          setInput('off')
          toast('已切到后台，摄像头已关闭')
        }
      }
    }
    const exit = () => {
      pause()
      if (input !== 'off') setInput('off')
    }
    document.addEventListener('visibilitychange', state)
    window.addEventListener('pagehide', exit)
    return () => {
      document.removeEventListener('visibilitychange', state)
      window.removeEventListener('pagehide', exit)
    }
  }, [input])
  useEffect(() => {
    if (full) {
      document.body.classList.add('focused')
      window.scrollTo(0, 0)
    }
    return () => document.body.classList.remove('focused')
  }, [full])
  useEffect(() => {
    function hot(e: KeyboardEvent) {
      if (panel || e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return
      if (e.key === 'Escape') {
        if (armed.current) {
          arm(false)
          led.current = false
          return
        }
        if (hold.current) {
          endHold()
          return
        }
        if (yaw !== null) setYaw(null)
        else setFull(false)
        return
      }
      if ((e.target as HTMLElement)?.closest('input,select,button,textarea,a,dialog')) return
      if (e.code === 'Space') {
        e.preventDefault()
        if (!e.repeat) begin()
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        step(e.key === 'ArrowRight' ? 1 : -1)
      }
    }
    window.addEventListener('keydown', hot)
    return () => window.removeEventListener('keydown', hot)
  })
  const step = (d: number) => {
    pause()
    jump(clamp(((Math.floor(beat + 0.01) + d) * span) / 2, 0, duration - 0.01))
  }
  const changeLoop = () => {
    if (hold.current) endHold()
    const next = loop >= 0 ? -1 : idx
    setLoop(next)
    if (next >= 0) select(idx, true)
  }
  const vol = () => {
    if (prefs.volume) lastVolume.current = prefs.volume
    else void drums.current.unlock()
    patch({ volume: prefs.volume ? 0 : lastVolume.current })
  }
  const more = c.groups.length > 4
  const count = clock.count
  const both = input !== 'off'
  return (
    <main className={'content practice' + (full ? ' full' : '') + (both ? ' both' : '')}>
      <div className="lesson-heading">
        <div className="lesson-title">
          <span className="lesson-no">{excerpt ? '本机' : '第' + names[ci] + '课'}</span>
          <h1>{c.name}</h1>
          <span className="level">{c.level}</span>
        </div>
        <div className="metadata">
          {!clip && (
            <span title="每分钟节拍数">
              <Drum size={17} />
              {c.bpm} BPM
            </span>
          )}
          <span>
            <Layers3 size={16} />
            {clip ? groups + ' 段' : groups * 2 + ' 拍 × ' + c.rounds + ' 轮'}
          </span>
          <span>
            <Clock3 size={16} />
            {lengthText(duration)}
          </span>
        </div>
        {clip ? (
          <button className="secondary swap" onClick={props.remove}>
            <X size={16} />
            移除片段
          </button>
        ) : (
          <button className="secondary swap" onClick={() => modal('switch')}>
            <ListMusic size={18} />
            切换课程
            <ChevronDown size={15} />
          </button>
        )}
      </div>
      <div className="room" ref={stage}>
        <section className="teacher panel" aria-label="动作示范">
          <div
            className={
              'stage' +
              (clip ? (puppet ? ' c1 replay' : ' is-clip') : ' c' + ci) +
              (yaw !== null ? ' rotating' : '')
            }
          >
            {!clip && (
              <>
                <div className="ground-shadow" />
                {anatomy ? (
                  <Anatomy beat={beat} index={ci} />
                ) : (
                  <Avatar
                    index={ci}
                    beat={beat}
                    cover={cover}
                    yaw={yaw}
                    onError={(m) => {
                      setYaw(null)
                      toast(m)
                    }}
                  />
                )}
              </>
            )}
            {clip &&
              (puppet ? (
                <>
                  <div className="ground-shadow" />
                  <Puppet
                    clip={clip}
                    time={clock.time}
                    failure={() => {
                      reenact(false)
                      setHidden(true)
                      toast('当前设备无法渲染三维角色，已切到人体骨架')
                    }}
                  />
                </>
              ) : (
                <TeacherVideo clip={clip} clock={clock} hide={hidden} />
              ))}
            <div className="stage-heading">
              <div className="mentor">
                <i />
                {clip
                  ? puppet
                    ? '小棒重演'
                    : clip.example
                      ? '合成示范'
                      : '授权示范'
                  : anatomy
                    ? '人体骨架'
                    : '小棒示范'}
              </div>
              <div className="stage-options">
                {clip ? (
                  <>
                    {clip.allowPuppet && (
                      <button
                        className="glass puppet"
                        onClick={() => reenact(!puppet)}
                        aria-pressed={puppet}
                        aria-label="小棒重演"
                        title="仅用获准改编的姿态近似重演"
                      >
                        <img src="/emblem.svg" alt="" />
                        {puppet ? '返回' : '重演'}
                      </button>
                    )}
                    {!puppet && (
                      <button
                        className="glass"
                        title="显示或隐藏授权视频"
                        onClick={() => setHidden(!hidden)}
                        aria-label="显示或隐藏授权视频"
                      >
                        {hidden ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <button
                      className="glass"
                      aria-pressed={anatomy}
                      title="人体比例骨架"
                      aria-label="人体比例骨架"
                      onClick={() => {
                        changeMode(!anatomy)
                        setCover(false)
                        setYaw(null)
                      }}
                    >
                      <ScanLine size={19} />
                    </button>
                    <button
                      className="glass"
                      aria-pressed={yaw !== null}
                      title="旋转 3D 视角"
                      aria-label="旋转 3D 视角"
                      onClick={() => {
                        setCover(false)
                        changeMode(false)
                        setYaw(yaw === null ? 0.49 : null)
                      }}
                    >
                      <Rotate3d size={20} />
                    </button>
                  </>
                )}
                <button
                  className="glass"
                  title={full ? '退出专注模式' : '专注模式'}
                  aria-label={full ? '退出专注模式' : '专注模式'}
                  onClick={() => setFull(!full)}
                >
                  {full ? <Minimize2 size={19} /> : <Maximize2 size={19} />}
                </button>
              </div>
            </div>
            {yaw !== null ? (
              <Angle yaw={yaw} setYaw={setYaw} />
            ) : (
              showing &&
              !clip && (
                <div className="beats">
                  <span>
                    {round + 1} / {c.rounds} 轮
                  </span>
                  <div>
                    {Array.from({ length: 8 }, (_, i) => (
                      <button
                        aria-label={'定位到第' + (i + 1) + '拍'}
                        key={i}
                        className={i === Math.floor(beat) % 8 ? 'hit' : ''}
                        onClick={() => jump(((Math.floor(beat / 8) * 8 + i) * span) / 2)}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )
            )}
            {waiting && (
              <div className="count awaiting">
                <ScanLine size={31} />
                <strong role="status">等你全身入镜</strong>
                <span>站稳后自动倒数 3 秒</span>
                <div>
                  <button onClick={begin}>取消</button>
                  <button
                    onClick={() => {
                      arm(false)
                      led.current = true
                      play(false)
                    }}
                  >
                    直接开始
                  </button>
                </div>
              </div>
            )}
            {count > 0 && (
              <div className="count" onClick={pause}>
                <strong key={count}>{count}</strong>
                <span>站稳，准备跟练</span>
              </div>
            )}
          </div>
          {drill ? (
            <div className="hold-controls">
              <div className="hold-indicator">
                <span>
                  <b>第 {(Math.floor(beat + 0.001) % 8) + 1} 拍</b>
                  {group.title}
                </span>
                <span className="hold-copy">{fill ? '保持一下' : '保持 0.7 秒'}</span>
              </div>
              <div
                className="hold-meter"
                role="progressbar"
                aria-label="姿势保持进度"
                aria-valuenow={Math.round(fill * 100)}
              >
                <i style={{ width: 100 * fill + '%' }} />
              </div>
              <button className="link" onClick={() => advanceHold(false)}>
                跳过
                <ChevronRight size={15} />
              </button>
              <button className="secondary" onClick={endHold}>
                退出定格
              </button>
            </div>
          ) : (
            <Controls
              waiting={waiting}
              clock={clock}
              toggle={begin}
              seek={jump}
              duration={duration}
              speed={(speed) => patch({ speed })}
              volume={vol}
              muted={!prefs.volume}
              setLoop={changeLoop}
              loop={loop >= 0}
              step={step}
              clip={!!clip}
            />
          )}
        </section>
        <CameraPanel
          key={input}
          samplePath={clip ? null : ci === 0 ? '/practice.mp4' : '/practice-' + c.id + '.mp4'}
          sampleBpm={c.bpm}
          sampleDuration={duration / c.rounds}
          goalAt={(t) =>
            clip
              ? atClip(clip, t)?.status === 'one'
                ? (atClip(clip, t)?.xy ?? null)
                : null
              : flatten(sample(c, (t / span) * 2).p)
          }
          input={input}
          setInput={setInput}
          settings={prefs}
          setOverlay={(overlay) => patch({ overlay })}
          clock={() => now.current}
          onFrame={handleFrame}
          drill={drill}
          running={clock.running || drill}
          feedback
          fullscreen={full}
          info={() => modal('rules')}
          onReady={(ok, detector = true) => {
            setLoading(false)
            visionOk.current = ok && detector
            if (!ok) {
              auto.current = false
              arm(false)
              pause()
              return
            }
            if (!detector && armed.current) {
              arm(false)
              play(true)
              return
            }
            if (auto.current && !panel && !document.hidden) {
              auto.current = false
              setCover(false)
              const count = input === 'camera' && prefs.count
              led.current = true
              startTimed(count, detector)
            }
          }}
        />
      </div>
      {full && (
        <div className="focus-caption">
          <button onClick={() => select((idx + groups - 1) % groups)} aria-label="上一段">
            <ChevronsLeft />
          </button>
          <div>
            <strong>{group.title}</strong>
            <span>{group.cue}</span>
          </div>
          <button onClick={() => select((idx + 1) % groups)} aria-label="下一段">
            <ChevronsRight />
          </button>
        </div>
      )}
      <div className="breakdown">
        <div className="section-line">
          <h2>
            <Ornament />
            动作拆解
          </h2>
          {more ? (
            <div className="pages">
              <button
                onClick={() => {
                  pause()
                  setBlock(batch - 1)
                }}
                disabled={!batch}
                aria-label="上一组"
              >
                <ChevronsLeft size={17} />
              </button>
              {batch + 1} / {Math.ceil(groups / 4)}
              <button
                onClick={() => {
                  pause()
                  setBlock(batch + 1)
                }}
                disabled={batch + 1 >= Math.ceil(groups / 4)}
                aria-label="下一组"
              >
                <ChevronsRight size={17} />
              </button>
            </div>
          ) : (
            <small>点击动作，跳转练习</small>
          )}
          {both && !clip && !loading && (
            <button className="hold-toggle" aria-pressed={drill} onClick={startHold}>
              <ScanLine size={16} />
              {drill ? '退出定格' : '定格练习'}
            </button>
          )}
          <button
            onClick={changeLoop}
            className="repeat-switch"
            role="switch"
            aria-checked={loop >= 0}
          >
            <Repeat2 size={17} />
            分段循环
            <span className="switch">
              <i />
            </span>
          </button>
        </div>
        <div className="group-row">
          {c.groups.slice(batch * 4, batch * 4 + 4).map((g, n) => {
            const i = n + batch * 4
            return (
              <button
                className={'group-card' + (i === idx ? ' current' : '')}
                key={i}
                onClick={() => select(i)}
                aria-pressed={idx === i}
              >
                {clip ? (
                  <span className="part-icon">
                    <ScanLine size={31} />
                  </span>
                ) : (
                  <span className="thumb">
                    <img alt="" src={still(ci, i)} />
                  </span>
                )}
                <span className="part">
                  <small>
                    {clip
                      ? minute(i * span) + ' – ' + minute((i + 1) * span)
                      : '第 ' + (i * 2 + 1) + '–' + (i * 2 + 2) + ' 拍'}
                  </small>
                  <strong>{g.title}</strong>
                </span>
                {idx === i ? (
                  <span className="active-wave">
                    <AudioLines strokeWidth={2.1} size={20} />
                  </span>
                ) : (
                  <span className="mini-play">
                    <Play size={11} fill="currentColor" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div className="tips">
          <Lightbulb size={19} />
          <strong>动作要领</strong>
          <span>{group.tips}</span>
          {!clip && (
            <button onClick={() => modal('source')}>
              看传承原课
              <ArrowUpRight size={15} />
            </button>
          )}
        </div>
      </div>
      {panel === 'report' && report && (
        <Result
          props={props}
          input={reportInput}
          report={report}
          focus={nextFocus(evidence.current)}
          again={() => {
            modal(null)
            resetEvidence()
            jump(0)
            setLoop(-1)
            if (reportInput !== 'off') {
              setInput(reportInput)
              auto.current = true
            } else play(false)
          }}
          select={(i) => {
            modal(null)
            resetEvidence()
            setLoop(i)
            jump(i * span)
          }}
        />
      )}
    </main>
  )
}
