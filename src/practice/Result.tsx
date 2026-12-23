import { ArrowRight, ChevronRight, Lightbulb, RotateCcw } from 'lucide-react'
import { customCourse, lengthText } from '../app/store'
import { nextFocus, type Report } from '../motion/compare'
import { courses } from '../motion/lessons'
import { Dialog } from '../ui/Dialog'

import type { Input, PracticeProps as Props } from '../app/types'

export function Result({
  report,
  props,
  input,
  again,
  select,
  focus,
}: {
  focus: ReturnType<typeof nextFocus>
  report: Report
  props: Props
  input: Input
  again: () => void
  select: (idx: number) => void
}) {
  const { clip, course, open, modal } = props,
    watch = input === 'off'
  const c = clip ? customCourse(clip.duration) : courses[course]
  const next = course < courses.length - 1
  const subtitle = watch ? '已看完示范' : input === 'sample' ? '原创样例体验完成' : '这一轮练习结束'
  return (
    <Dialog
      close={() => modal(null)}
      title={subtitle}
      body={
        <div className="result">
          <div className="result-top">
            <img src={'/xiaobang/cover' + (clip ? 0 : course) + '.webp'} alt="" />
            <div>
              <small>
                {c.name} · {lengthText(report.elapsed)}
              </small>
              <strong>
                {watch ? (
                  '准备好一起练了吗？'
                ) : report.enough ? (
                  <>
                    {report.value}
                    <em> / 100</em>
                  </>
                ) : (
                  '可用画面不足'
                )}
              </strong>
              <span>
                {watch
                  ? '试试慢速练习，跟着鼓点分解动作'
                  : report.enough
                    ? '姿态相似度 · 仅供练习参考'
                    : '请保证光线充足，单人全身入镜'}
              </span>
            </div>
          </div>
          {!watch && (
            <>
              <div className="mini-grid">
                <div>
                  手臂<b>{report.arms ?? '—'}</b>
                </div>
                <div>
                  下肢<b>{report.legs ?? '—'}</b>
                </div>
                <div>
                  可用采样<b>{report.coverage}%</b>
                </div>
              </div>
              {focus && input === 'camera' && (
                <button className="next-focus" onClick={() => select(focus.group)}>
                  <Lightbulb size={20} />
                  <span>
                    <strong>下一轮先练 · {c.groups[focus.group].title}</strong>
                    <span>{focus.message}</span>
                    <small>
                      这一段 {focus.total} 次可用采样中，有 {focus.count} 次出现这个提示
                    </small>
                  </span>
                  <ChevronRight size={18} />
                </button>
              )}
              <div className="row-title">
                分段回看<small>选取一段再次练习</small>
              </div>
              {c.groups.map((g, i) => (
                <button key={i} className="result-line" onClick={() => select(i)}>
                  <span>{g.title}</span>
                  <i>
                    <b style={{ width: ((report.enough ? report.groups[i] : 0) || 0) + '%' }} />
                  </i>
                  <strong>{report.enough ? (report.groups[i] ?? '—') : '—'}</strong>
                  <ChevronRight size={14} />
                </button>
              ))}
              <p className="help-note">
                {input === 'sample'
                  ? '使用原创合成视频体验，不计入个人记录。'
                  : clip
                    ? '已授权片段仅在本次会话中使用。'
                    : '比较二维关节方向与相对位置，不评定流派或传承水平。'}
              </p>
            </>
          )}
        </div>
      }
      footer={
        <>
          <button className="secondary" onClick={again}>
            <RotateCcw size={16} />
            再练一次
          </button>
          <button
            className="primary"
            onClick={() =>
              watch && !clip
                ? open(course, 'camera')
                : next && !clip
                  ? open(course + 1)
                  : modal('switch')
            }
          >
            {watch && !clip ? '开启摄像头' : next && !clip ? '下一课' : '选择其他课程'}
            <ArrowRight size={16} />
          </button>
        </>
      }
    />
  )
}
