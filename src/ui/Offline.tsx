import { Download, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Phase = 'off' | 'ready' | 'busy' | 'done' | 'error'
export function Offline() {
  const [state, setState] = useState<Phase>('off'),
    [progress, setProgress] = useState(0)
  const link = useRef<MessagePort | null>(null)
  function ask(action: 'download' | 'check' | 'clear') {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return
    if (action === 'download') {
      setProgress(0)
      setState('busy')
    }
    navigator.serviceWorker.ready
      .then((reg) => {
        if (!reg.active) return
        const ch = new MessageChannel()
        link.current?.close()
        link.current = ch.port1
        link.current.onmessage = ({ data }) => {
          if (data.clear) setState('ready')
          if (typeof data.complete === 'boolean') setState(data.complete ? 'done' : 'ready')
          if (typeof data.progress === 'number') setProgress(data.progress)
          if (data.error) setState('error')
        }
        reg.active.postMessage(action, [ch.port2])
      })
      .catch(() => setState('error'))
  }
  useEffect(() => {
    if (import.meta.env.PROD) ask('check')
    return () => link.current?.close()
  }, [])
  if (state === 'off') return null
  return (
    <div className="offline">
      <span>
        <strong>离线练习</strong>
        <small>
          {state === 'done'
            ? '本机静态资源已就绪，外部原片仍需联网。'
            : state === 'error'
              ? '未能下载全部文件。请检查网络与存储空间。'
              : state === 'busy'
                ? '保持此窗口开启，已缓存 ' + progress + '%'
                : '约 87 MB，仅缓存本站程序、原创素材和模型。'}
        </small>
      </span>
      <button
        className="link"
        disabled={state === 'busy'}
        onClick={() => ask(state === 'done' ? 'clear' : 'download')}
      >
        {state === 'done' ? (
          <>
            <Trash2 size={15} />
            清理缓存
          </>
        ) : (
          <>
            <Download size={16} />
            {state === 'busy' ? '正在准备' : '提前下载'}
          </>
        )}
      </button>
    </div>
  )
}
