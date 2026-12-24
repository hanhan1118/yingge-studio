import { useState } from 'react'

const angles = [
  ['正面', '红巾上的金色如意纹，正中衬着一颗碧绿的珠子。'],
  ['斜侧', '木槌两端浑圆。跟练时请空手，留出伸臂的空间。'],
  ['侧面', '白色绒边从肩头延伸到衣摆，靴面也有一道金线。'],
  ['背面', '头巾在脑后束成结，两条巾尾随动作摆动。'],
  ['特写', '小棒有一双亮眼睛，笑起来两颊红扑扑的。'],
] as const

export function Portrait() {
  const [selected, setSelected] = useState(0)
  const [label, caption] = angles[selected]
  return (
    <details className="xb-portrait">
      <summary>认识小棒 · 五视图</summary>
      <div className="xb-showcase">
        <div
          role="img"
          aria-label={'小棒 · ' + label}
          style={{ backgroundPosition: 25 * selected + '% 50%' }}
        />
        <div role="group" aria-label="选择小棒的展示角度">
          {angles.map(([name], i) => (
            <button
              type="button"
              key={name}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{caption}</p>
      </div>
    </details>
  )
}
