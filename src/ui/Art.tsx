import type { Frame, XY } from '../motion/compare'
import { edges, joints, type Joint } from '../motion/dance'

export function Motif({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 310 95"
      fill="none"
      role="presentation"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M4 69c51 6 67-27 148-11 26 5 67-6 63-27-5-27-58-18-57 1 0 16 42 11 34-4-3-6-18-3-18 1M148 42c-9-17 11-34 34-35 24-1 39 8 49 20 27-5 34 11 27 20-10 12-26-1-12-7" />
        <path d="M17 78c76-29 92-3 165-7 37-2 42-16 60-14 33 4 47-19 25-29m-154 9c-16-13-48-5-51 9-3 10 15 11 21 3M52 61q-10-26 27-37c15-5 36-3 44 4 4-5 7-6 13-7M90 88c72-5 117 18 162-21m-12 12q41-2 65-27" />
      </g>
    </svg>
  )
}

export function Figure() {
  const pts: XY[] = [
    [109, 76],
    [171, 76],
    [78, 89],
    [202, 89],
    [61, 48],
    [219, 48],
    [120, 129],
    [160, 129],
    [87, 165],
    [193, 165],
    [73, 213],
    [207, 213],
  ]
  return (
    <svg className="figure" viewBox="0 0 280 250" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="shade" x2=".17" y2=".93">
          <stop stopColor="#ecc1a2" />
          <stop offset="1" stopColor="#d79672" />
        </linearGradient>
        <linearGradient id="arms" x2=".1" y2="1">
          <stop stopColor="#f4c8ae" />
          <stop offset="1" stopColor="#edb28f" />
        </linearGradient>
        <pattern id="dots" x="0" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".6" fill="#e18969" opacity=".36" />
        </pattern>
        <radialGradient id="haze">
          <stop stopColor="#f4c094" stopOpacity=".45" />
          <stop offset="1" stopColor="#fff1da" stopOpacity=".2" />
        </radialGradient>
      </defs>
      <circle cx="140" cy="125" r="115" fill="url(#haze)" />
      <circle cx="140" cy="125" r="102" fill="url(#dots)" opacity=".58" />
      <circle
        cx="140"
        cy="125"
        r="99"
        stroke="#e9b996"
        strokeWidth=".9"
        strokeDasharray="2 5"
        opacity=".68"
      />
      <ellipse cx="140" cy="225" rx="112" ry="6" fill="#d9ac8c" opacity=".17" />
      <g stroke="#e09e76" strokeWidth="2.4" strokeLinecap="round">
        <path d="M20 50V34Q20 26 28 26H43 M237 26H252Q260 26 260 34V50 M20 196V212Q20 220 28 220H43 M237 220H252Q260 220 260 212V196" />
      </g>
      <g opacity=".87">
        {[false, true].map((m) => (
          <g key={String(m)} transform={m ? 'translate(280 0) scale(-1 1)' : ''}>
            <path
              d="M103 67Q95 68 86 73L81 78Q78 70 71 61L68 52L71 47L70 39L64 34L57 33L52 37L51 47L56 54Q58 80 68 94Q73 103 82 100L109 89"
              fill="url(#arms)"
            />
            <path d="M72 59L55 63L57 69L74 66Z" fill="#d8926a" />
            <path d="M80 200L80 220Q78 224 72 224H46Q44 220 48 217L64 208L68 193Z" fill="#c58161" />
            <path
              d="M109 119Q82 142 73 158L72 169Q64 185 64 205L82 208Q89 196 91 186L100 171Q125 157 136 150L140.5 149V122Z"
              fill="url(#shade)"
            />
            <path
              d="M103 65C98 65 93 69 88 71L95 94L110 92L114 121L104 137L140.5 141V56Z"
              fill="#e9ad87"
            />
            <path
              d="M104 88L110 113L118 102Z M71 185L82 193L81 206L65 203Z"
              fill="#c0794c"
              opacity=".26"
            />
            <path d="M112 115H140V123H111Z" fill="#c08055" />
          </g>
        ))}
        <path
          d="M132 49L129 61Q140 74 151 61L148 49 M124 35Q117 30 124 44L127 46Q131 58 140 59Q149 58 153 46L156 44Q163 30 156 35L151 22H129Z"
          fill="url(#arms)"
        />
        <path
          d="M124 38Q118 20 132 17Q139 13 147 17Q162 20 156 38L151 29Q142 34 129 29L126 38Z"
          fill="#d49572"
        />
        <path
          d="M123 28Q141 23 157 28L156 33Q141 29 124 33Z M154 28L166 21L175 26L157 32L167 39L164 44L155 34"
          fill="#d8815d"
        />
        <path d="M118 117Q102 132 94 136Q101 141 109 155L121 128Z" fill="#cf835b" opacity=".75" />
      </g>
      <g stroke="#b85237" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        <path d="M61 48L78 89L109 76L120 129L87 165L73 213 M109 76H171 M120 129H160 M219 48L202 89L171 76L160 129L193 165L207 213" />
        {pts.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i < 4 ? 4.4 : 4.8} fill="#fffbf6" />
        ))}
      </g>
    </svg>
  )
}

export function Bones({
  frame,
  mark = [],
  ghost = false,
}: {
  frame: Frame | null
  mark?: Joint[]
  ghost?: boolean
}) {
  const xy = frame?.xy
  if (!xy || !frame) return null
  const show = (j: Joint) => !frame.hidden.includes(j)
  return (
    <svg
      viewBox={'0 0 ' + frame.ratio + ' 1'}
      preserveAspectRatio="xMidYMid meet"
      className={'bones' + (ghost ? ' ghost' : '')}
      aria-hidden="true"
    >
      {edges.map(
        ([a, b], i) =>
          show(a) &&
          show(b) && (
            <line
              key={i}
              x1={xy[a][0]}
              y1={xy[a][1]}
              x2={xy[b][0]}
              y2={xy[b][1]}
              stroke={ghost ? '#f4b57c' : '#63eccd'}
              strokeWidth=".007"
              strokeLinecap="round"
            />
          ),
      )}
      {joints.map(
        (j) =>
          show(j) && (
            <circle
              key={j}
              cx={xy[j][0]}
              cy={xy[j][1]}
              r={mark.includes(j) ? 0.016 : 0.011}
              fill={mark.includes(j) ? '#ffa643' : ghost ? '#ffdd9e' : '#35b597'}
              stroke="#fffdeb"
              strokeWidth=".004"
            />
          ),
      )}
    </svg>
  )
}

export function Ornament() {
  return (
    <svg
      className="ornament"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 0L16 6L12 11L8 6Z M12 13L16 18L12 24L8 18Z M0 12L6 8L11 12L6 16Z M13 12L18 8L24 12L18 16Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Drum({ size = 19 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="11" rx="9.6" ry="3.3" />
      <path d="M2.4 11V18C2.4 22.8 21.6 22.8 21.6 18V11M5.2 2.4L9.8 9.4M19.1 2.4L13.7 9.4M7 14L10 20M10 20L14 14M14 14L17 20" />
    </svg>
  )
}
