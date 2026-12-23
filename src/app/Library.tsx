import { ArrowRight, Clock3, FileVideo2, Layers3, ListMusic, Play, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Heritage } from '../heritage/Heritage'
import { seconds } from '../motion/dance'
import { courses } from '../motion/lessons'
import { Drum } from '../ui/Art'
import { History } from './History'
import { lengthText, names } from './store'
import type { LibraryProps } from './types'

function Lessons(p: LibraryProps) {
  const [level, set] = useState('全部')
  return (
    <main className="content secondary-page">
      <div className="sub-heading">
        <div>
          <h1>课程库</h1>
          <p>六节原创启蒙课，先站稳，再练手臂和脚步。居家练习请空手，按自己的节奏来。</p>
        </div>
        <button className="secondary" onClick={() => p.modal('import')}>
          <FileVideo2 size={18} />
          用授权片跟练
        </button>
      </div>
      <div className="course-filter tabs">
        {['全部', '入门', '基础', '进阶'].map((k) => (
          <button key={k} aria-pressed={k === level} onClick={() => set(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="course-grid">
        {courses.map((c, i) =>
          level === c.level || level === '全部' ? (
            <article className="course-box panel" key={c.id}>
              <button
                onClick={() => p.open(i)}
                className={'course-art c' + i}
                aria-label={'开始练习' + c.name}
                style={{ '--tint': c.color } as React.CSSProperties}
              >
                <span className="card-number">第{names[i]}课</span>
                <img src={'/xiaobang/cover' + i + '.webp'} loading="lazy" alt="" />
                <span className="round-play">
                  <Play size={18} fill="currentColor" />
                </span>
              </button>
              <div className="course-info">
                <h2>
                  {c.name}
                  <span className="level">{c.level}</span>
                </h2>
                <p>{c.desc}</p>
                <div className="mini-meta">
                  <span>
                    <Drum size={16} />
                    {c.bpm} BPM
                  </span>
                  <span>
                    <Layers3 size={15} />
                    {c.groups.length * 2} 拍 × {c.rounds} 轮
                  </span>
                  <span>
                    <Clock3 size={15} />
                    {lengthText(seconds(c))}
                  </span>
                </div>
                <div className="course-foot">
                  <button className="link" onClick={() => p.open(i, 'off', 0)}>
                    <RepeatIcon />
                    逐段练习
                  </button>
                  <button className="start" onClick={() => p.open(i)}>
                    进入跟练
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ) : null,
        )}
      </div>
      <div className="banner">
        <ShieldCheck size={22} />
        <span>六课由本站独立编排。想看传承人访谈和节目中的教学，可前往传承馆。</span>
        <button onClick={() => p.go('heritage')}>
          去传承馆
          <ArrowRight size={15} />
        </button>
      </div>
    </main>
  )
}

function RepeatIcon() {
  return <ListMusic size={17} />
}

export function Library(p: LibraryProps) {
  return p.page === 'lessons' ? (
    <Lessons {...p} />
  ) : p.page === 'heritage' ? (
    <Heritage key={String(p.mirror)} {...p} />
  ) : (
    <History {...p} />
  )
}
