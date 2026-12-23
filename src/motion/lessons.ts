// Two consecutive beat keys per segment. The final sequence reuses earlier segments.
import type { Arm, Course, Motion, Segment } from './dance.ts'

const ready: Arm = [-53, 92, 71, 0.34],
  high: Arm = [13, 74, 52, 0.38],
  out: Arm = [-17, 27, 50, 0.36],
  fold: Arm = [-72, 163, 71, 0.65],
  cross: Arm = [-84, 154, 86, 0.75],
  down: Arm = [-47, -8, 52, 0.42],
  lift: Arm = [-15, 80, 56, 0.48],
  inside: Arm = [-79, 138, 68, 0.67],
  wide: Arm = [2, 9, 45, 0.28]
const movement = (
  L: Arm = ready,
  R: Arm = ready,
  low = 0.5,
  shift = 0,
  tilt = 0,
  step = 0,
  lift = 0,
): Motion => ({ L, R, low, shift, tilt, step, lift })
function segment(
  title: string,
  short: string,
  cue: string,
  tips: string,
  check: Segment['check'],
  a: Motion,
  b: Motion,
): Segment {
  return { title, short, cue, tips, check, keys: [a, b] }
}

const base1 = segment(
  '开步架槌',
  '开步',
  '双脚打开，屈肘亮槌',
  '先站稳，脚尖自然外展。双手空握，手腕略高于肘，肩膀放松。',
  'both',
  movement(lift, lift, 0.47),
  movement(ready, ready, 0.3),
)
const base2 = segment(
  '屈膝沉身',
  '下沉',
  '膝盖微屈，重心下沉',
  '身体保持朝前。只沉到舒适高度，膝盖与脚尖大致同向，别憋气。',
  'stance',
  movement(ready, ready, 0.91),
  movement(inside, inside, 0.71),
)
const base3 = segment(
  '展臂亮相',
  '展开',
  '两臂向外打开，保持站稳',
  '手从身前向两侧打开，屈肘不锁死，双手不超过头顶。',
  'arms',
  movement(out, out, 0.8),
  movement(lift, lift, 0.5),
)
const base4 = segment(
  '收槌回正',
  '回正',
  '收回双手，缓缓起身',
  '松肩屈肘，双拳回到胸前，脚下先不动。等下一轮鼓点。',
  'both',
  movement(inside, inside, 0.48),
  movement(ready, ready, 0.29),
)
const swing1 = segment(
  '左架右收',
  '左架',
  '左手上架，右手回收',
  '面向屏幕，左肘抬到肩膀附近，右手收在胸前，避免耸肩。',
  'arms',
  movement(high, fold, 0.6, -0.32, 4),
  movement(out, inside, 0.82, -0.36, 5),
)
const swing2 = segment(
  '双手过渡',
  '过渡',
  '双手收拢，身形回正',
  '双拳经过胸前，两手留出距离。先回到中间再换方向。',
  'arms',
  movement(inside, inside, 0.53),
  movement(ready, ready, 0.4),
)
const swing3 = segment(
  '右架左收',
  '右架',
  '右手上架，左手回收',
  '换右手做同样的动作，感受身体两侧的差异，保持呼吸。',
  'arms',
  movement(fold, high, 0.6, 0.32, -4),
  movement(inside, out, 0.82, 0.36, -5),
)
const swing4 = segment(
  '双槌齐展',
  '齐展',
  '两手齐展，屈肘归位',
  '两手同时打开，眼看前方。手臂没有完全伸直也没关系。',
  'arms',
  movement(wide, wide, 0.82),
  movement(ready, ready, 0.35),
)
const join1 = segment(
  '双槌外开',
  '外开',
  '先将两拳向外打开',
  '稍微屈膝，双拳在肩膀两侧，肘部保持自然弯曲。',
  'arms',
  movement(out, out, 0.7),
  movement(lift, lift, 0.53),
)
const join2 = segment(
  '胸前合槌',
  '合槌',
  '拳向内收，到胸前停住',
  '用空拳模拟合槌，留一拳距离。不要真的撞击，不在脸前交叉。',
  'cross',
  movement(cross, cross, 0.78),
  movement(inside, inside, 0.52),
)
const join3 = segment(
  '左右分槌',
  '分槌',
  '从身前向两侧分开',
  '两手回到身体两边，高度保持一致，肩膀下沉。',
  'arms',
  movement(out, out, 0.84),
  movement(ready, ready, 0.63),
)
const join4 = segment(
  '再合归位',
  '再合',
  '轻合一次，再回到起势',
  '在重拍到来时向内并拢，两侧同步，随后放松还原。',
  'cross',
  movement(cross, cross, 0.78),
  movement(ready, ready, 0.32),
)
const weight1 = segment(
  '向左移重',
  '左移',
  '向左移重，左臂外展',
  '双脚先不离地，向左脚分配更多重量，躯干保持稳定。',
  'travel',
  movement(out, inside, 0.67, -0.94, 4),
  movement(lift, fold, 0.8, -0.86, 3),
)
const weight2 = segment(
  '重心归中',
  '归中',
  '手臂回收，重心回正',
  '轻轻收回左手，身体回到两脚之间。避免左右晃头。',
  'travel',
  movement(ready, ready, 0.48, -0.1),
  movement(inside, inside, 0.58),
)
const weight3 = segment(
  '向右移重',
  '右移',
  '向右移重，右臂外展',
  '身体向右平稳移动，右臂打开，保持双脚贴地。',
  'travel',
  movement(inside, out, 0.67, 0.94, -4),
  movement(fold, lift, 0.8, 0.86, -3),
)
const weight4 = segment(
  '松膝还原',
  '还原',
  '缓缓归中，松膝抬手',
  '回到中间，屈膝站稳。下一轮先减小重心移动的幅度。',
  'travel',
  movement(ready, ready, 0.53, 0.1),
  movement(lift, lift, 0.42),
)
const touch1 = segment(
  '左起点步',
  '左点',
  '右脚站稳，左脚轻点',
  '重心先放右侧，左脚向外轻点，脚离地尽量低。',
  'travel',
  movement(inside, lift, 0.48, 0.75, -5, -1, -1),
  movement(out, ready, 0.7, -0.38, 3),
)
const touch2 = segment(
  '回身展臂',
  '回展',
  '重量还原，向外亮槌',
  '脚下站稳后，双臂再向外打开。小空间可不抬脚。',
  'arms',
  movement(ready, ready, 0.48),
  movement(lift, lift, 0.55),
)
const touch3 = segment(
  '右起点步',
  '右点',
  '左脚站稳，右脚轻点',
  '重心先放左侧，右脚向外轻点。腿脚不适时原地移重即可。',
  'travel',
  movement(lift, inside, 0.48, -0.75, 5, 1, 1),
  movement(ready, out, 0.7, 0.38, -3),
)
const touch4 = segment(
  '合势站定',
  '站定',
  '双脚落稳，放松双手',
  '把双拳轻收回身侧，膝盖不用完全伸直。不要屏息。',
  'stance',
  movement(inside, inside, 0.61),
  movement(down, down, 0.22),
)
const course = (
  id: string,
  name: string,
  subtitle: string,
  desc: string,
  bpm: number,
  level: string,
  rounds: number,
  source: number,
  color: string,
  groups: Segment[],
): Course => ({ id, name, subtitle, desc, bpm, level, rounds, source, color, groups })
export const courses: Course[] = [
  course(
    'base',
    '马步架槌',
    '下盘与起势',
    '从稳定的站姿开始，体会双手架槌时上身与下盘的配合。',
    72,
    '入门',
    4,
    0,
    '#ead9bb',
    [base1, base2, base3, base4],
  ),
  course(
    'swing',
    '左右摆槌',
    '单侧协调',
    '轮流摆开左右手，跟紧每一次换边的重拍。',
    76,
    '入门',
    4,
    1,
    '#cadbd4',
    [swing1, swing2, swing3, swing4],
  ),
  course(
    'join',
    '双槌开合',
    '手臂配合',
    '两臂向外再向内，空手感受对槌时的节拍与停顿。',
    76,
    '基础',
    4,
    0,
    '#ecd3c6',
    [join1, join2, join3, join4],
  ),
  course(
    'weight',
    '左右移重',
    '重心转换',
    '在双脚之间平移身体，练习重心和手臂方向的协调。',
    68,
    '基础',
    4,
    2,
    '#cfdbde',
    [weight1, weight2, weight3, weight4],
  ),
  course(
    'touch',
    '交替点步',
    '轻步与节奏',
    '脚尖轻点，左右换重心，在有限的空间里把步子做稳。',
    72,
    '基础',
    4,
    1,
    '#e2d8b4',
    [touch1, touch2, touch3, touch4],
  ),
  course(
    'flow',
    '英歌小连段',
    '综合练习',
    '串起前五课的动作，练习连贯的起势、换边和收势。',
    84,
    '进阶',
    2,
    0,
    '#d9d1bf',
    [base1, base2, swing1, swing3, join1, join2, weight1, weight3, touch1, touch2, touch3, touch4],
  ),
]
