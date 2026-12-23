import { ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'

export function Dialog({
  title,
  close,
  body,
  wide = false,
  footer,
}: {
  title: string
  close: () => void
  body: ReactNode
  wide?: boolean
  footer?: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = ref.current!
    node.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      node.close()
      document.body.style.overflow = old
    }
  }, [])
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      className={wide ? 'wide' : ''}
    >
      <article className="dialog-shell">
        <header className="modal-heading">
          <h2>{title}</h2>
          <button className="icon" aria-label="关闭弹窗" onClick={close}>
            <X size={21} />
          </button>
        </header>
        <div className="modal-body">{body}</div>
        {footer && <footer className="modal-footer">{footer}</footer>}
      </article>
    </dialog>
  )
}

export function Switch({
  value,
  change,
  label,
  note,
}: {
  value: boolean
  change: (n: boolean) => void
  label: string
  note?: string
}) {
  return (
    <button
      className="toggle-field"
      role="switch"
      aria-checked={value}
      onClick={() => change(!value)}
    >
      <span>
        <strong>{label}</strong>
        {note && <small>{note}</small>}
      </span>
      <span className="switch">
        <i />
      </span>
    </button>
  )
}

export function Choice({ label, change }: { label: string; change: () => void }) {
  return (
    <button className="choice" onClick={change}>
      {label}
      <ChevronRight size={18} />
    </button>
  )
}
