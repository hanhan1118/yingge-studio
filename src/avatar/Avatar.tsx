import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { still } from '../app/store'
import { clamp, edges, joints, sample, type Joint } from '../motion/dance'
import { courses } from '../motion/lessons'

const atlas = (k: number, i: number) => '/xiaobang/atlas/' + k + '-' + i + '.webp'
const cache = new Map<string, Promise<HTMLImageElement>>()
function preload(src: string) {
  let value = cache.get(src)
  if (!value) {
    value = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error('素材读取失败'))
      img.src = src
    })
    cache.set(src, value)
    value.catch(() => cache.delete(src))
    while (cache.size > 4) cache.delete(cache.keys().next().value!)
  } else {
    cache.delete(src)
    cache.set(src, value)
  }
  return value
}

export function warm(k: number, t = 0) {
  const span = courses[k].groups.length * 2
  for (const i of [0, 1]) preload(atlas(k, Math.floor(t + i) % span)).catch(() => {})
}

export function Anatomy({ index, beat }: { index: number; beat: number }) {
  const { p, head, neck } = sample(courses[index], beat, false)
  const path = (a: Joint, b: Joint) => ({
    x1: p[a][0],
    y1: 1.805 - p[a][1],
    x2: p[b][0],
    y2: 1.805 - p[b][1],
  })
  return (
    <svg className="anatomy" viewBox="-1.12 0 2.24 1.99" aria-label="人体比例骨架示范" role="img">
      <path
        d={
          ['sL', 'sR', 'hR', 'hL']
            .map((v, i) => {
              const a = p[v as Joint]
              return (i ? 'L' : 'M') + a[0] + ' ' + (1.805 - a[1])
            })
            .join(' ') + 'Z'
        }
        fill="#154b4d"
        opacity=".88"
      />
      <circle
        cx={head[0]}
        cy={1.805 - head[1]}
        r=".114"
        fill="#164e4e"
        stroke="#ffedb6"
        strokeWidth=".014"
      />
      <line
        x1={neck[0]}
        x2={head[0]}
        y1={1.86 - neck[1]}
        y2={1.805 - head[1]}
        stroke="#164e4e"
        strokeWidth=".073"
      />
      {edges.map(([a, b]) => (
        <line
          key={a + b}
          {...path(a, b)}
          stroke="#123f41"
          strokeLinecap="round"
          strokeWidth=".078"
        />
      ))}
      {edges.map(([a, b]) => (
        <line
          key={a + b}
          {...path(a, b)}
          stroke="#79cfc2"
          strokeLinecap="round"
          strokeWidth=".018"
        />
      ))}
      {joints.map((j) => (
        <circle
          key={j}
          cx={p[j][0]}
          cy={1.805 - p[j][1]}
          r={j[0] === 'w' ? 0.059 : 0.036}
          stroke="#173b38"
          fill={j[0] === 'w' ? '#ed6a36' : '#fff1c9'}
          strokeWidth=".01"
        />
      ))}
    </svg>
  )
}

type Stage = ReturnType<(typeof import('./xiaobang'))['xiaobangStage']>
export function Avatar({
  index,
  beat,
  yaw,
  cover,
  onError,
}: {
  index: number
  beat: number
  yaw: number | null
  cover: boolean
  onError: (msg: string) => void
}) {
  const paint = useRef<HTMLCanvasElement>(null),
    gl = useRef<HTMLCanvasElement>(null),
    stage = useRef<Stage | null>(null)
  const last = useRef({ index, beat, yaw })
  last.current = { index, beat, yaw }
  const [hasGL, setGL] = useState(false),
    [hasImg, setImg] = useState(false),
    [fallback, setFallback] = useState(false)
  const n = courses[index].groups.length * 2,
    b = Math.floor(beat) % n,
    f = Math.floor((beat % 1) * 16)
  const rotate = yaw !== null
  useEffect(() => {
    let cancelled = false
    if (!rotate) {
      setGL(false)
      return
    }
    const node = gl.current!
    const fail = () => {
      if (!cancelled) onError('此设备暂不支持 3D 视角，可以继续使用正面示范')
    }
    node.addEventListener('webglcontextlost', fail)
    import('./xiaobang')
      .then(({ xiaobangStage }) => {
        if (cancelled || !gl.current) return
        const st = (stage.current = xiaobangStage(
          node,
          Math.min(
            1000,
            Math.max(530, Math.round(node.clientHeight * (window.devicePixelRatio || 1))),
          ),
        ))
        const { index, beat, yaw } = last.current
        st.draw(sample(courses[index], beat, true), beat * 0.79 + 0.23, yaw ?? 0)
        setGL(true)
      })
      .catch(fail)
    return () => {
      cancelled = true
      node.removeEventListener('webglcontextlost', fail)
      stage.current?.dispose()
      stage.current = null
    }
  }, [rotate])
  useLayoutEffect(() => {
    if (stage.current && yaw !== null) {
      stage.current.draw(sample(courses[index], beat, true), beat * 0.79 + 0.23, yaw)
    }
  }, [index, beat, yaw])
  useEffect(() => {
    if (cover) {
      let v = window.setTimeout(() => warm(index), 900)
      return () => clearTimeout(v)
    }
  }, [cover, index])
  useLayoutEffect(() => {
    setImg(false)
    setFallback(false)
  }, [index])
  useLayoutEffect(() => {
    if (cover || hasGL || fallback) return
    let gone = false
    const work = preload(atlas(index, b))
    preload(atlas(index, (b + 1) % n)).catch(() => {})
    work
      .then((sheet) => {
        if (!paint.current || gone) return
        const ctx = paint.current.getContext('2d')!
        ctx.clearRect(0, 0, 588, 490)
        ctx.drawImage(sheet, (f % 4) * 588, Math.floor(f / 4) * 490, 588, 490, 0, 0, 588, 490)
        setImg(true)
      })
      .catch(() => {
        if (!gone) setFallback(true)
      })
    return () => {
      gone = true
    }
  }, [index, b, f, n, cover, hasGL, fallback])
  return (
    <>
      {!rotate && (
        <div
          role="img"
          className="lion-beat"
          aria-label="小狮子随节拍点头"
          style={{
            backgroundPosition: `${((f % 4) * 100) / 3}% ${(Math.floor(f / 4) * 100) / 3}%`,
          }}
        />
      )}
      <div className="xiaobang" aria-label="英歌少年小棒示范" role="img">
        {!hasGL && (cover || fallback || !hasImg) && (
          <img
            alt=""
            draggable="false"
            src={
              cover ? '/xiaobang/cover' + index + '.webp' : still(index, Math.floor(b / 2), b % 2)
            }
          />
        )}
        <canvas
          width={588}
          height={490}
          ref={paint}
          style={{ visibility: hasImg && !cover && !hasGL && !fallback ? 'visible' : 'hidden' }}
        />
        {rotate && <canvas ref={gl} style={{ visibility: hasGL ? 'visible' : 'hidden' }} />}
      </div>
    </>
  )
}

export function Angle({ yaw, setYaw }: { yaw: number; setYaw: (y: number) => void }) {
  return (
    <div className="angle-box">
      <button onClick={() => setYaw(-0.85)} aria-label="左侧看示范">
        左侧
      </button>
      <input
        aria-label="左右旋转视角"
        type="range"
        min="-3.14"
        max="3.14"
        value={yaw}
        step=".01"
        onChange={(e) => setYaw(clamp(+e.target.value, -3.14, 3.14))}
      />
      <button onClick={() => setYaw(0.85)} aria-label="右侧看示范">
        右侧
      </button>
      <button onClick={() => setYaw(3.14)} aria-label="从背面看示范">
        背面
      </button>
      <button className="recenter" onClick={() => setYaw(0)}>
        回正
      </button>
    </div>
  )
}

// A private clip never enters this component unless its local adaptation flag is set.
import type { Clip } from '../motion/compare'
import { puppet } from '../motion/retarget'

export function Puppet({ clip, time, failure }: { clip: Clip; time: number; failure: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    stage = useRef<Stage | null>(null)
  const last = useRef({ time, failure })
  last.current = { time, failure }
  const [ready, done] = useState(false)
  useEffect(() => {
    let disposed = false
    const node = canvas.current!
    function fail() {
      if (!disposed) last.current.failure()
    }
    node.addEventListener('webglcontextlost', fail)
    import('./xiaobang')
      .then(({ xiaobangStage }) => {
        if (disposed || !clip.allowPuppet) return
        stage.current = xiaobangStage(
          node,
          Math.min(820, Math.max(460, Math.round(node.clientHeight * window.devicePixelRatio))),
        )
        done(true)
      })
      .catch(fail)
    return () => {
      disposed = true
      node.removeEventListener('webglcontextlost', fail)
      stage.current?.dispose()
      stage.current = null
    }
  }, [clip])
  const p = puppet(clip, time)
  useLayoutEffect(() => {
    if (p && ready) stage.current?.draw(p, time, 0)
  }, [time, ready])
  return (
    <>
      <div className="xiaobang" role="img" aria-label="基于获准分析的本机片段近似重演">
        <canvas ref={canvas} style={{ visibility: ready && p ? 'visible' : 'hidden' }} />
      </div>
      {p && ready ? (
        <span className="teacher-note">二维姿态近似重演 · 槌向为示意</span>
      ) : (
        <div className="teacher-note">{!ready ? '正在准备小棒…' : '参考关节不可用，暂停重演'}</div>
      )}
    </>
  )
}
