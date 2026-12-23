import { AlertCircle, ArrowRight, ChevronRight, FileVideo2, Film, LockKeyhole } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { LibraryProps } from '../app/types'
import { clamp } from '../motion/dance'
import { Dialog } from '../ui/Dialog'
import { indexVideo } from '../vision/media'

type Source = { url: string; name: string; duration: number; demo: boolean }
export function Importer(p: LibraryProps) {
  const [consent, agree] = useState(false),
    [src, setSrc] = useState<Source | null>(null),
    [err, error] = useState(''),
    [percent, status] = useState<number | null>(null)
  const [animation, permit] = useState(false)
  const [start, from] = useState(0),
    [end, to] = useState(0)
  const choose = useRef<HTMLInputElement>(null),
    v = useRef<HTMLVideoElement>(null),
    op = useRef<AbortController | null>(null),
    owned = useRef('')
  const pending = percent !== null
  const close = () => {
    op.current?.abort()
    p.modal(null)
  }
  const wipe = () => {
    if (owned.current) URL.revokeObjectURL(owned.current)
    owned.current = ''
  }
  useEffect(
    () => () => {
      op.current?.abort()
      wipe()
    },
    [],
  )
  function reset() {
    if (v.current) {
      v.current.pause()
      v.current.removeAttribute('src')
      v.current.load()
    }
    setSrc(null)
    permit(false)
    wipe()
    error('')
    from(0)
    to(0)
    if (choose.current) choose.current.value = ''
  }
  function open(file?: File, demo = false) {
    reset()
    if (!demo && (!file || !consent)) return
    if (file && file.size > 350 * 1024 * 1024) {
      error('文件过大，请将片段剪至 350 MB 以内。')
      return
    }
    const url = demo ? '/practice.mp4' : URL.createObjectURL(file!)
    if (!demo) owned.current = url
    setSrc({ url, name: demo ? '本站原创合成样例' : file!.name, duration: 0, demo })
  }
  function loaded(n: HTMLVideoElement) {
    if (!src) return
    if (!Number.isFinite(n.duration) || n.duration < 1.5 || !n.videoWidth) {
      error('请使用时长至少 1.5 秒的清晰单人视频。')
      return
    }
    setSrc({ ...src, duration: n.duration })
    from(0)
    to(Math.min(10, n.duration))
  }
  function seek(num: number, isStart: boolean) {
    if (!src || !Number.isFinite(num)) return
    const x = clamp(num, 0, src.duration)
    if (isStart) {
      const a = Math.min(x, src.duration - 1.5)
      from(a)
      to(clamp(end, a + 1.5, Math.min(a + 30, src.duration)))
    } else {
      const b = Math.max(x, 1.5)
      to(b)
      from(clamp(start, Math.max(0, b - 30), b - 1.5))
    }
    if (v.current) {
      v.current.pause()
      v.current.currentTime = Math.min(src.duration - 0.02, x)
    }
  }
  async function build() {
    if (pending || !src || !v.current || !src.duration || (!src.demo && !consent)) return
    const controller = (op.current = new AbortController())
    error('')
    status(0)
    v.current?.pause()
    try {
      const clip = await indexVideo(
        v.current,
        src.url,
        start,
        end - start,
        controller.signal,
        (x) => status(Math.round(x * 100)),
      )
      if (controller.signal.aborted) return
      owned.current = ''
      p.load({ ...clip, allowPuppet: src.demo || animation, example: src.demo })
      p.toast('已识别 ' + clip.valid + ' / ' + clip.frames.length + ' 个采样点，仅本次有效')
    } catch (ex) {
      if (controller.signal.aborted) return
      let msg = (ex as Error).message
      error(
        /[\u4e00-\u9fa5]/.test(msg) ? msg : '本机识别模型加载失败。请检查本地资源或更换浏览器。',
      )
      status(null)
    }
  }
  const can = src && (src.demo || consent) && !pending && src.duration > 0
  return (
    <Dialog
      title="用授权片跟练"
      close={close}
      body={
        <div className="import-body">
          <p>
            选用本人拍摄并享有使用权、或已获得明确许可的正面单人示范。截取 1.5 至 30
            秒，在本机匹配示范者和你的动作。
          </p>
          <a
            href="/authorization.docx"
            download="英歌习舞堂-授权核对表.docx"
            className="download-consent"
          >
            下载可编辑授权核对表 <span>Word</span>
          </a>
          {!src?.demo && (
            <label className="consent">
              <input
                type="checkbox"
                checked={consent}
                disabled={pending}
                onChange={(e) => {
                  agree(e.currentTarget.checked)
                  if (!e.currentTarget.checked) reset()
                }}
              />
              <span>
                我确认有权播放、分析这段视频，已获得示范者同意，且用途、相关编舞和素材均在许可范围内。
              </span>
            </label>
          )}
          <input
            hidden
            type="file"
            ref={choose}
            aria-label="选择本机授权片"
            disabled={!consent || pending}
            accept="video/mp4,video/webm,video/quicktime"
            onChange={(e) => {
              if (e.target.files?.[0]) open(e.target.files[0])
            }}
          />
          {!src ? (
            <>
              <button
                disabled={!consent}
                onClick={() => choose.current?.click()}
                className="file-zone"
              >
                <FileVideo2 size={31} />
                <strong>{consent ? '选择本机视频' : '请先确认使用权限'}</strong>
                <small>建议使用 H.264 MP4，最多 350 MB</small>
              </button>
              <button className="choice" onClick={() => open(undefined, true)}>
                先用本站原创样例测试识别
                <ChevronRight size={17} />
              </button>
            </>
          ) : (
            <div className="clip-editor">
              <div className="file-name">
                <Film size={17} />
                <span>{src.name}</span>
                <button onClick={reset} disabled={pending}>
                  更换
                </button>
              </div>
              <video
                ref={v}
                preload="auto"
                muted
                playsInline
                disablePictureInPicture
                controls={false}
                src={src.url}
                onLoadedMetadata={(e) => loaded(e.currentTarget)}
                onError={() => {
                  if (src && v.current?.getAttribute('src'))
                    error('无法解码，请换用标准 MP4 文件。')
                }}
              />
              {src.duration > 0 && (
                <fieldset disabled={pending}>
                  <legend>分析时段 · {(end - start).toFixed(1)} 秒</legend>
                  <label>
                    起点
                    <input
                      type="range"
                      min="0"
                      max={src.duration}
                      step=".1"
                      aria-label="开始秒数"
                      value={start}
                      onChange={(e) => seek(+e.target.value, true)}
                    />
                    <span>{start.toFixed(1)} 秒</span>
                  </label>
                  <label>
                    终点
                    <input
                      type="range"
                      min="0"
                      max={src.duration}
                      step=".1"
                      aria-label="结束秒数"
                      value={end}
                      onChange={(e) => seek(+e.target.value, false)}
                    />
                    <span>{end.toFixed(1)} 秒</span>
                  </label>
                </fieldset>
              )}
              {src.demo ? (
                <p className="demo-license">这是本站原创样例，可试用小棒重演。</p>
              ) : (
                <label className="consent animation-consent">
                  <input
                    type="checkbox"
                    disabled={pending}
                    checked={animation}
                    onChange={(e) => permit(e.currentTarget.checked)}
                  />
                  <span>
                    可选。我另有权把本片动作改编为角色动画，同意在本机用小棒近似重演。未勾选时只做画面和姿态对照。
                  </span>
                </label>
              )}
            </div>
          )}
          {pending && (
            <div className="progress-local" role="status">
              <progress value={percent ?? 0} max="100" />
              <span>{percent ? '正提取关节点 ' + percent + '%' : '准备本机模型…'}</span>
            </div>
          )}
          {err && (
            <p className="form-error" role="alert">
              <AlertCircle size={16} />
              {err}
            </p>
          )}
          <p className="help-note">
            <LockKeyhole size={15} />
            静音处理，不上传。离开跟练室或移除片段后释放视频和临时关节数据。原课链接不支持导入。
          </p>
        </div>
      }
      footer={
        <>
          <button className="secondary" onClick={close}>
            {pending ? '取消处理' : '取消'}
          </button>
          <button className="primary" disabled={!can} onClick={build}>
            {pending ? '本机分析中' : '分析并跟练'}
            <ArrowRight size={16} />
          </button>
        </>
      }
    />
  )
}
