import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BookOpenText, History, Settings, CircleHelp, Landmark, SquarePlay } from 'lucide-react'
import { Practice } from './practice/Practice'
import type { Input, Panel, PracticeOptions, LibraryProps } from './app/types'
import {
  readLocal,
  saveLocal,
  defaults,
  speeds,
  type Settings as Prefs,
  type Entry,
  type Page,
} from './app/store'
import { courses } from './motion/lessons'

import { Motif } from './ui/Art'
import { Library } from './app/Library'
import { Modals } from './app/Modals'
import './styles/studio.css'
import './styles/responsive.css'
import './styles/library.css'

const tabs = [
  ['practice', '跟练室', SquarePlay],
  ['lessons', '课程库', BookOpenText],
  ['heritage', '传承馆', Landmark],
  ['history', '练习记录', History],
] as const
// Course links select only a built-in lesson. URL data never starts a camera or loads a file.
const lesson = () => courses.findIndex((c) => location.hash === '#practice/' + c.id)
const permalink = (course: number) => '#practice/' + courses[course].id
const program = () => {
  const match = /^#heritage\/(0|1|6|7|8)$/.exec(location.hash)
  return match ? Number(match[1]) : null
}

const route = (): Page =>
  program() !== null
    ? 'heritage'
    : tabs.find((t) => location.hash === '#' + t[0])?.[0] || 'practice'
function App() {
  const [page, setPage] = useState<Page>(route)
  const [mirror, setMirror] = useState<number | null>(program)
  const [panel, modal] = useState<Panel | null>(null)
  const [option, update] = useState<PracticeOptions & { keyNum: number }>({
    course: Math.max(0, lesson()),
    initial: 'off',
    clip: null,
    keyNum: 0,
  })
  const [msg, note] = useState(''),
    timer = useRef<number>(0)
  function toast(s: string) {
    window.clearTimeout(timer.current)
    note(s)
    timer.current = window.setTimeout(() => note(''), 3900)
  }
  const [prefs, usePrefs] = useState<Prefs>(() => {
    const p = { ...defaults, ...readLocal('settings', defaults) }
    if (!Number.isFinite(p.volume) || p.volume < 0 || p.volume > 1) p.volume = defaults.volume
    if (!speeds.includes(p.speed)) p.speed = 1
    p.remember = p.remember === true
    return p
  })
  function patch(p: Partial<Prefs>) {
    usePrefs((o) => {
      const next = { ...o, ...p }
      saveLocal('settings', next)
      return next
    })
  }
  const [entries, setEntries] = useState<Entry[]>(() => {
    let list = readLocal<Entry[]>('scores', [])
    if (!Array.isArray(list)) return []
    return list.filter(
      (e) => courses[e?.course] && Array.isArray(e?.stats?.groups) && Number.isFinite(e?.date),
    )
  })
  function write(list: Entry[]) {
    if (!saveLocal('scores', list.length ? list : null)) {
      toast('浏览器禁止本地存储，未能写入记录')
      return false
    }
    setEntries(list)
    return true
  }
  function go(target: Page, replace = false) {
    modal(null)
    setMirror(null)
    if (target !== page || mirror !== null) {
      if (!replace)
        history.pushState(null, '', target === 'practice' ? permalink(option.course) : '#' + target)
      setPage(target)
      if (page === 'practice') {
        update((o) => ({
          ...o,
          initial: 'off',
          clip: null,
          segment: undefined,
          keyNum: o.keyNum + 1,
        }))
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  function watch(id: number) {
    if (![0, 1, 6, 7, 8].includes(id)) return
    go('heritage', true)
    history.pushState(null, '', '#heritage/' + id)
    setMirror(id)
  }
  const current = useRef(page)
  current.current = page
  useEffect(() => {
    let last = ''
    function change() {
      const target = route(),
        idx = lesson()
      const href = location.href
      if (href === last) return
      last = href
      queueMicrotask(() => {
        last = ''
      })
      setMirror(program())
      modal(null)
      if (current.current !== target || idx >= 0) {
        update((o) =>
          idx >= 0 && current.current === 'practice' && o.course === idx && !o.clip
            ? o
            : {
                ...o,
                course: idx >= 0 ? idx : o.course,
                clip: null,
                initial: 'off',
                segment: undefined,
                keyNum: o.keyNum + 1,
              },
        )
        setPage(target)
        window.scrollTo(0, 0)
      }
    }
    window.addEventListener('popstate', change)
    window.addEventListener('hashchange', change)
    return () => {
      window.removeEventListener('popstate', change)
      window.removeEventListener('hashchange', change)
    }
  }, [])
  useEffect(() => {
    document.title =
      '英歌习舞堂 · ' +
      (page === 'practice' && !option.clip
        ? courses[option.course].name
        : tabs.find((t) => t[0] === page)![1])
  }, [page, option.course, option.clip])
  useEffect(() => {
    const url = option.clip?.url
    return () => {
      if (url) URL.revokeObjectURL(url)
    }
  }, [option.clip])
  function open(course: number, initial: Input = 'off', segment?: number) {
    go('practice')
    history.replaceState(null, '', permalink(course))
    update((o) => ({ course, initial, segment, clip: null, keyNum: o.keyNum + 1 }))
  }
  const props: LibraryProps = {
    prefs,
    patch,
    modal,
    toast,
    open,
    panel,
    entries,
    write,
    option,
    page,
    go,
    watch,
    mirror,
    load(clip) {
      go('practice')
      history.replaceState(null, '', '#practice')
      update((o) => ({ course: 0, initial: 'off', clip, keyNum: o.keyNum + 1 }))
    },
  }
  return (
    <>
      <header className="top">
        <div className="content navbar">
          <button className="brand" aria-label="英歌习舞堂首页" onClick={() => go('practice')}>
            <img src="/emblem.svg" alt="" />
            <span>英歌习舞堂</span>
          </button>
          <nav>
            {tabs.map(([p, t, I]) => (
              <a
                key={p}
                href={'#' + p}
                aria-current={p === page ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  go(p)
                }}
              >
                <I strokeWidth={1.9} size={18} />
                {t}
              </a>
            ))}
          </nav>
          <div className="head-actions">
            <button className="guide" aria-label="使用指南" onClick={() => modal('help')}>
              <CircleHelp size={19} />
              <span>使用指南</span>
            </button>
            <i />
            <button
              className="icon"
              title="练习设置"
              aria-label="练习设置"
              onClick={() => modal('settings')}
            >
              <Settings size={21} />
            </button>
          </div>
        </div>
      </header>
      <div className="paper">
        <Motif className="cloud-left" />
        <Motif className="cloud-right" />
      </div>
      {page === 'practice' ? (
        <Practice
          key={option.keyNum}
          {...props}
          {...option}
          save={(v) => write([v, ...entries].slice(0, 200))}
          remove={() => {
            open(0)
            toast('本地片段和临时关节数据已移除')
          }}
        />
      ) : (
        <Library {...props} />
      )}
      <footer className="foot content">
        <span>
          英歌习舞堂 <i>·</i> 潮汕英歌舞原创启蒙练习
        </span>
        <div>
          <button onClick={() => modal('privacy')}>版权与隐私</button>
          <b />
          <button onClick={() => modal('rules')}>如何评估动作</button>
        </div>
      </footer>
      {panel && panel !== 'report' && <Modals key={panel} {...props} />}
      <div className={'toast' + (msg ? ' shown' : '')} role="status" aria-live="polite">
        {msg}
      </div>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
if (import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
}
