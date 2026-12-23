import {
  ArrowRight,
  ChevronRight,
  Download,
  LockKeyhole,
  RotateCcw,
  Settings,
  Trash2,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { courses } from '../motion/lessons'
import { Motif, Ornament } from '../ui/Art'
import { Dialog } from '../ui/Dialog'
import { minute, n2 } from './store'
import type { LibraryProps } from './types'

export function History(p: LibraryProps) {
  const { entries, write, toast, modal, open } = p
  const [ask, del] = useState<string>(''),
    [detail, view] = useState('')
  const counts = useMemo(() => {
    let secs = 0
    const days = new Set<string>(),
      coverage = new Set<number>()
    for (const row of entries) {
      secs += row.stats.elapsed
      coverage.add(row.course)
      days.add(new Date(row.date).toDateString())
    }
    return [
      entries.length + ' 次',
      Math.floor(secs / 60) + ' 分 ' + (secs % 60) + ' 秒',
      days.size + ' 天',
      coverage.size + ' / ' + courses.length,
    ]
  }, [entries])
  function exportFile() {
    const a = document.createElement('a')
    const csv = [
      '日期,课程,练习秒数,姿态相似度,手臂,下肢,可用样本数,比较尝试数',
      ...entries.map((e) =>
        [
          new Date(e.date).toISOString(),
          courses[e.course].name,
          e.stats.elapsed,
          e.stats.value,
          e.stats.arms,
          e.stats.legs,
          e.stats.n,
          e.stats.observed,
        ].join(','),
      ),
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }))
    a.href = url
    a.download = '英歌习舞堂-练习记录.csv'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  }
  return (
    <main className="content secondary-page history">
      <div className="sub-heading">
        <div>
          <h1>练习记录</h1>
          <p>
            仅保存在当前浏览器。
            {p.prefs.remember ? '已开启自动保存，最多记录最近 200 次。' : '自动保存已关闭。'}
          </p>
        </div>
        <div className="sub-actions">
          {entries.length > 0 ? (
            <>
              <button className="secondary" onClick={exportFile}>
                <Download size={16} />
                导出 CSV
              </button>
              <button className="secondary" onClick={() => del('all')}>
                <Trash2 size={16} />
                清空记录
              </button>
            </>
          ) : (
            <button className="secondary" onClick={() => modal('settings')}>
              <Settings size={17} />
              记录设置
            </button>
          )}
        </div>
      </div>
      <div className="history-data">
        {['跟练次数', '练习用时', '练习天数', '已练课程'].map((t, i) => (
          <div key={t}>
            <Motif />
            <span>{t}</span>
            <strong>{counts[i]}</strong>
          </div>
        ))}
      </div>
      <div className="section-line">
        <h2>
          <Ornament />
          最近练习
        </h2>
        {entries.length > 0 && (
          <button className="link right" onClick={() => modal('settings')}>
            <Settings size={16} />
            记录设置
          </button>
        )}
      </div>
      <div className="paper-panel">
        {!entries.length ? (
          <div className="empty-records">
            <div className="empty-image">
              <Motif />
              <img src="/xiaobang/cover4.webp" alt="" />
            </div>
            <h2>还没有练习记录</h2>
            <p>
              开启本机记录后，完成一轮有足够可用画面的摄像头练习，就能在这里回看。观看示范、样例和授权片均不计入。
            </p>
            <div>
              <button className="primary" onClick={() => open(0)}>
                从第一课开始
                <ArrowRight size={17} />
              </button>
              {!p.prefs.remember && (
                <button className="link" onClick={() => modal('settings')}>
                  了解本机记录
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        ) : (
          entries.map((e) => {
            const d = new Date(e.date),
              c = courses[e.course],
              isOpen = detail === e.id
            return (
              <article className="record" key={e.id}>
                <div className="record-line">
                  <img alt="" src={'/xiaobang/cover' + e.course + '.webp'} />
                  <div className="rec-name">
                    <h3>{c.name}</h3>
                    <small>
                      {d.getFullYear()}.{n2(d.getMonth() + 1)}.{n2(d.getDate())}　
                      {minute(d.getHours() * 60 + d.getMinutes())}
                    </small>
                  </div>
                  <div className="rec-length">
                    <small>练习用时</small>
                    {e.stats.elapsed} 秒
                  </div>
                  <div>
                    <small>姿态相似度</small>
                    <b>{e.stats.value ?? '—'}</b>
                  </div>
                  <button
                    className="link"
                    onClick={() => view(isOpen ? '' : e.id)}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? '收起' : '查看'}
                    <ChevronRight size={17} />
                  </button>
                </div>
                {isOpen && (
                  <div className="detail-line">
                    <p>
                      手臂 {e.stats.arms ?? '—'}　下肢 {e.stats.legs ?? '—'}　可用采样{' '}
                      {e.stats.coverage}%
                    </p>
                    <div>
                      {c.groups.map((g, i) => (
                        <button onClick={() => open(e.course, 'off', i)} key={i}>
                          {g.title}
                          <b>{e.stats.groups[i] ?? '—'}</b>
                          <RotateCcw size={14} />
                        </button>
                      ))}
                    </div>
                    <button className="link" onClick={() => del(e.id)}>
                      <Trash2 size={14} />
                      删除本次记录
                    </button>
                  </div>
                )}
              </article>
            )
          })
        )}
      </div>
      <div className="banner">
        <LockKeyhole size={19} />
        <span>只保存日期、课次、练习用时和汇总指标。清理浏览器站点数据后无法恢复。</span>
        <button onClick={() => modal('rules')}>
          如何评估
          <ChevronRight size={16} />
        </button>
      </div>
      {ask && (
        <Dialog
          title={ask === 'all' ? '清空全部记录？' : '删除本次记录？'}
          close={() => del('')}
          body={
            <p>此操作将移除本浏览器中的{ask === 'all' ? '全部' : '这条'}练习记录，无法撤销。</p>
          }
          footer={
            <>
              <button className="secondary" onClick={() => del('')}>
                取消
              </button>
              <button
                className="primary"
                onClick={() => {
                  if (write(ask === 'all' ? [] : entries.filter((e) => e.id !== ask)))
                    toast('记录已删除')
                  del('')
                }}
              >
                确认删除
              </button>
            </>
          }
        />
      )}
    </main>
  )
}
