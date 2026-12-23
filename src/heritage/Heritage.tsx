import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  FileVideo2,
  Landmark,
  ScanLine,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import type { Input, LibraryProps } from '../app/types'
import { CameraPanel } from '../practice/Camera'
import { Drum, Motif, Ornament } from '../ui/Art'
import { portrait, reference, sources, strands } from './origins'

export function External({
  to,
  children,
  style,
}: {
  to: string
  children: ReactNode
  style?: string
}) {
  return (
    <a
      className={style || 'external'}
      rel="noopener noreferrer"
      target="_blank"
      href={to}
      referrerPolicy="no-referrer"
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  )
}

export function Footage({ i, start }: { i: number; start?: (i: number) => void }) {
  const item = sources[i]
  return (
    <article className="source-row">
      <div className={'picture p' + item.theme}>
        <Motif />
        {item.type === '学跳' ? (
          <Drum size={31} />
        ) : item.type === '访谈' ? (
          <BookOpen size={28} />
        ) : (
          <Landmark size={30} />
        )}
      </div>
      <div className="source-copy">
        <small>
          {item.by}　{item.time}
        </small>
        <h3>{item.title}</h3>
        <p>{item.focus}</p>
      </div>
      <div className="source-actions">
        <External to={item.url} style="secondary">
          看原片
        </External>
        {start && (item.type === '学跳' || item.type === '传习') && (
          <button className="link" onClick={() => start(i)}>
            对镜跟学
            <ChevronRight size={15} />
          </button>
        )}
      </div>
    </article>
  )
}

export function Heritage(p: LibraryProps) {
  const source = p.mirror,
    [type, filter] = useState('全部'),
    [focus, only] = useState(false)
  const [camera, setCamera] = useState<Input>('off')
  useEffect(() => {
    const stop = () => {
      if (document.hidden) setCamera('off')
    }
    document.addEventListener('visibilitychange', stop)
    window.addEventListener('pagehide', stop)
    return () => {
      document.removeEventListener('visibilitychange', stop)
      window.removeEventListener('pagehide', stop)
    }
  }, [])
  if (source !== null) {
    const item = sources[source]
    return (
      <main className={'content secondary-page side' + (focus ? ' large-mirror' : '')}>
        <div className="mirror-row">
          <button
            className="link"
            onClick={() => {
              setCamera('off')
              p.go('heritage')
            }}
          >
            <ArrowLeft size={16} />
            返回传承馆
          </button>
          <button
            className="secondary"
            onClick={() => {
              only(!focus)
              window.scrollTo(0, 0)
            }}
          >
            <ScanLine size={17} />
            {focus ? '展开跟学说明' : '放大跟练镜'}
          </button>
        </div>
        <div className="sub-heading">
          <h1>原课对镜跟学</h1>
          <p>原片在央视网播放，这里只显示你自己的镜像。</p>
        </div>
        <div className="paired">
          <div className="paper-panel mirror-info">
            <span className="overline">
              {item.by}　{item.time}
            </span>
            <h2>{item.title}</h2>
            <p>{item.focus}</p>
            <External to={item.url} style="primary">
              打开央视原页
            </External>
            <ol className="steps">
              <li>在电脑上把原页和本页并排，手机可用第二台设备播放。</li>
              <li>回到这里开启摄像头，保持本页可见。移到后台会关闭摄像头。</li>
              <li>先空手练，观察双手与膝的位置。此模式不读取原片，也不计算相似度。</li>
            </ol>
            <button className="link" onClick={() => p.open(0)}>
              改练原创入门课
              <ArrowRight size={15} />
            </button>
          </div>
          <CameraPanel
            input={camera}
            setInput={(v) => {
              if (v === 'sample') p.open(0, 'sample')
              else setCamera(v)
            }}
            settings={p.prefs}
            setOverlay={(overlay) => p.patch({ overlay })}
            clock={() => ({ time: 0, running: false, speed: 1 })}
            onReady={() => {}}
            onFrame={() => null}
            running={false}
            feedback={false}
            fullscreen={false}
            info={() => p.modal('privacy')}
            compact
          />
        </div>
      </main>
    )
  }
  return (
    <main className="content secondary-page">
      <div className="sub-heading">
        <div>
          <h1>传承馆</h1>
          <p>从传承人口述、项目档案和公开教学中了解英歌。原片在来源网站播放。</p>
        </div>
        <button className="secondary" onClick={() => p.modal('import')}>
          <FileVideo2 size={18} />
          用授权片跟练
        </button>
      </div>
      <div className="lineages">
        {strands.map((s, i) => (
          <section key={s.region} className={'lineage l' + i}>
            <Motif />
            <div className="inheritor">
              <h2>{s.region}英歌</h2>
              <small>{s.area}</small>
            </div>
            <div className="person">
              <strong>{s.name}</strong>
              <span>{s.role}国家级代表性传承人</span>
            </div>
            <p>{s.tip}</p>
            <aside>{s.detail}</aside>
            <div className="sub-actions">
              <External to={portrait(s.person)}>人物档案</External>
              <External to={reference(s.project)}>项目名录</External>
            </div>
            {i < 2 && (
              <button className="teacher-route" onClick={() => p.watch(i === 0 ? 7 : 6)}>
                {i === 0 ? '进校园 · 传习报道' : '潮阳 · 体验报道'}
                <ChevronRight size={16} />
              </button>
            )}
            {i === 2 && (
              <External to={sources[4].url} style="teacher-route">
                甲子 · 寻访节目
              </External>
            )}
          </section>
        ))}
      </div>
      <p className="source-credit">
        资料依据中国非物质文化遗产网 ·
        中国非物质文化遗产数字博物馆。人物仅作资料索引，本站原创课独立编排。
      </p>
      <div className="section-line">
        <h2>
          <Ornament />
          原片与访谈
        </h2>
        <div className="tabs">
          {['全部', '学跳', '传习', '访谈', '寻访'].map((k) => (
            <button key={k} aria-pressed={type === k} onClick={() => filter(k)}>
              {k}
            </button>
          ))}
        </div>
      </div>
      <div className="paper-panel source-list">
        {[0, 7, 1, 6, 2, 3, 4, 5, 8].map((i) =>
          type === '全部' || type === sources[i].type ? (
            <Footage key={i} i={i} start={p.watch} />
          ) : null,
        )}
      </div>
      <p className="source-credit">
        链接仅指向央视网节目页。外部页面可能调整、限区或需要其播放器。分屏时可以照镜练习，原课不进入识别流程。
      </p>
    </main>
  )
}
