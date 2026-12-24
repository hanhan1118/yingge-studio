'use strict'
const $ = (id) => document.getElementById(id)
const en = document.documentElement.lang === 'en'
const t = (cn, other) => (en ? other : cn)
const path = new URL('./', document.currentScript.src)
const url = document.querySelector('link[rel=canonical]').href
const choices = [...document.querySelectorAll('.choice')]
const steps = [...document.querySelectorAll('[data-beat]')]
const question = $('question').textContent
const cues = t(
  [
    '屈肘起势',
    '双手架起',
    '双膝微屈',
    '双手内收',
    '向外展臂',
    '放松双肘',
    '收槌',
    '回正',
  ],
  [
    'Bend elbows',
    'Raise hands',
    'Soften knees',
    'Hands in',
    'Open arms',
    'Soft elbows',
    'Draw in',
    'Reset',
  ],
)
const prompts = t(
  [
    '手腕还在胸前时，小棒已经把双臂展开了。',
    '看双肘和双手，哪一组动作还没跟上小棒？',
  ],
  [
    'As Xiaobang opens his arms, one pair of wrists is still close together.',
    'Look at the hands and elbows. Which figure hasn’t caught up with Xiaobang?',
  ],
)
let data,
  beat = 4,
  late = 1,
  answered = false,
  timer = null
function lines(points, guide) {
  const pos = (i) => [points[i][0] * 360, points[i][1] * 360 - 12]
  const color = guide ? '#a5571b' : '#145e53'
  const bones = data.edges.map(([a, b]) => 'M' + pos(a) + 'L' + pos(b)).join('')
  const circles = points
    .map((_, i) => {
      const [x, y] = pos(i)
      const wrist = data.wrists.includes(i)
      return (
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        (wrist ? 10 : 6) +
        '" fill="' +
        (guide ? '#fffaf0' : wrist ? '#bf4027' : color) +
        '" stroke="' +
        (guide ? color : '#fffaf0') +
        '" stroke-width="3"/>'
      )
    })
    .join('')
  return (
    '<path d="' +
    bones +
    '" stroke="' +
    color +
    '" stroke-linecap="round" stroke-width="' +
    (guide ? 5 : 8) +
    '" ' +
    (guide ? 'stroke-dasharray="8 8"' : '') +
    ' fill="none"/>' +
    circles
  )
}
function render() {
  $('coach').src = new URL('poses/0-' + beat + '.webp?v=120b', path)
  $('cue').textContent = cues[beat]
  $('beat').textContent = t('第 ' + (beat + 1) + ' 拍', 'Beat ' + (beat + 1))
  $('coach').alt = $('beat').textContent + ' · ' + cues[beat]
  steps.forEach((b, i) => b.setAttribute('aria-pressed', String(i === beat)))
  choices.forEach((b, i) => {
    const isLate = i === late,
      frame = data.beats[beat][isLate ? 'late' : 'on'],
      letter = 'AB'[i]
    const label = answered
      ? (isLate ? t('慢一拍', 'Late') : t('同步', 'On beat')) +
        ' · ' +
        frame.score.toFixed(2)
      : t('我选 ', 'Pick ') + letter
    const svg = b.querySelector('svg')
    svg.innerHTML =
      (answered ? lines(frame.guide, true) : '') + lines(frame.body, false)
    const gap = Math.abs(frame.body[4][0] - frame.body[5][0])
    const spread =
      gap > 0.5
        ? t('双臂张开', 'Arms wide')
        : gap < 0.23
          ? t('双手靠近', 'Hands close')
          : t('双手分开', 'Hands apart')
    svg.setAttribute('aria-label', letter + ' · ' + spread)
    b.querySelector('.label').textContent = label
    b.disabled = answered
    b.classList.toggle('late', answered && isLate)
  })
}
function stop() {
  clearInterval(timer)
  timer = null
  $('play').textContent = t('播放', 'Play')
}
function choose(i) {
  if (!data || answered) return
  answered = true
  $('question').textContent =
    i === late
      ? t('答对了！', 'You got it!')
      : t('再看手腕', 'Watch the wrists')
  const clue =
    beat === 4
      ? prompts[0]
      : t(
          '实线是合成样例，虚线是本拍目标。',
          'The dashed lines show where the solid figure should be.',
        )
  $('prompt').textContent =
    t('慢一拍的是 ' + 'AB'[late] + '。', 'AB'[late] + ' is a beat late. ') +
    clue
  $('after').hidden = $('again').hidden = false
  render()
  $('play').focus({ preventScroll: true })
}
choices.forEach((b, i) => (b.onclick = () => choose(i)))
function inspect(i) {
  beat = i
  $('question').textContent = t('逐拍对照', 'Beat by beat')
  $('prompt').textContent = t(
    '看手腕和虚线的距离。数字表示同一拍的姿态相似度，满分 100。',
    'Look at the gap between each wrist and the dashed line. Scores show pose similarity out of 100.',
  )
  render()
}
steps.forEach(
  (b, i) =>
    (b.onclick = () => {
      stop()
      inspect(i)
    }),
)
$('play').onclick = () => {
  if (timer !== null) {
    stop()
    return
  }
  inspect(0)
  $('play').textContent = t('暂停', 'Pause')
  timer = setInterval(() => {
    if (beat === 7) {
      stop()
      return
    }
    inspect(beat + 1)
  }, 60000 / data.bpm)
}
$('again').onclick = () => {
  stop()
  const options = [1, 3, 4, 5, 6, 7].filter((i) => i !== beat)
  beat = options[Math.floor(Math.random() * options.length)]
  late = Math.floor(Math.random() * 2)
  answered = false
  $('after').hidden = $('again').hidden = true
  $('question').textContent = question
  $('prompt').textContent = prompts[1]
  $('notice').textContent = ''
  render()
  choices[0].focus({ preventScroll: true })
}
$('share').onclick = async () => {
  try {
    await navigator.clipboard.writeText(url)
    $('notice').textContent = t('挑战链接已复制', 'Challenge link copied')
  } catch {
    $('notice').textContent = url
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})
fetch(new URL('frames.json', path))
  .then((r) => {
    if (!r.ok) throw Error()
    return r.json()
  })
  .then((d) => {
    data = d
    render()
    for (let i = 0; i < 8; i++)
      new Image().src = new URL('poses/0-' + i + '.webp?v=120b', path)
  })
  .catch(() => {
    $('notice').textContent = t(
      '样例加载失败，请刷新或打开图文版。',
      'Couldn’t load the poses. Refresh or try the text guide.',
    )
  })
