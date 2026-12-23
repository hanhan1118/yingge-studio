import { useEffect, useRef, useState } from 'react'
import { atClip, type Clip } from '../motion/compare'
import { Bones } from '../ui/Art'
import { type Clock } from './Player'

export function TeacherVideo({ clock, clip, hide }: { clock: Clock; clip: Clip; hide: boolean }) {
  const v = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!v.current || !ready) return
    const n = v.current,
      t = Math.min(clip.start + clock.time, clip.start + clip.duration - 0.003)
    if (n.playbackRate !== clock.speed) n.playbackRate = clock.speed
    if (!n.seeking && Math.abs(n.currentTime - t) > (clock.running ? 0.13 : 0.024))
      n.currentTime = t
    if (clock.running && n.paused) n.play().catch(() => setFailed(true))
    if (!clock.running && !n.paused) n.pause()
  }, [clock, ready])
  const frame = atClip(clip, clock.time)
  return (
    <div className="teacher-video">
      <video
        src={clip.url}
        muted
        playsInline
        disablePictureInPicture
        preload="auto"
        onLoadedData={() => setReady(true)}
        onError={() => setFailed(true)}
        ref={v}
        style={{ opacity: hide ? 0 : 1 }}
      />
      <Bones frame={frame} ghost />
      {failed ? (
        <div className="teacher-note">视频播放受限，继续查看关节轨迹</div>
      ) : (
        frame?.status !== 'one' && <div className="teacher-note">示范关节不完整 · 暂停比较</div>
      )}
    </div>
  )
}
