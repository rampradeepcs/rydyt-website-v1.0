import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { asset } from '../lib/asset'
import { HUD } from '../content'

export default function Hud() {
  const stageRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const inView = useInView(stageRef, { margin: '100px' })
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const stopped = paused || !!reduced

  /* The phone turns from pocket to handlebar as it scrolls into place. */
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'center center'] })
  const rotate = useTransform(scrollYProgress, [0.25, 0.9], [-90, 0])
  const scale = useTransform(scrollYProgress, [0.25, 0.9], [0.62, 1])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (inView && !stopped) v.play().catch(() => {})
    else v.pause()
  }, [inView, stopped, active])

  const show = (i: number) => { setProgress(0); setActive(i) }

  return (
    <section className="hud" id="hud">
      <div className="wrap">
        <div className="hud-head">
          <h2>Turn the phone. It becomes the dashboard.</h2>
          <p>Clamp it to the handlebar and Rydyt switches to a landscape view with only what a rider needs.</p>
        </div>

        <div className="hud-stage" ref={stageRef}>
          <motion.div className="device" style={reduced ? undefined : { rotate, scale }}>
            <video
              ref={videoRef}
              key={HUD[active].video}
              src={asset(HUD[active].video)}
              muted
              playsInline
              preload="metadata"
              aria-label={`Rydyt HUD mode showing ${HUD[active].title.toLowerCase()}`}
              onTimeUpdate={(e) => {
                const el = e.currentTarget
                if (el.duration) setProgress(el.currentTime / el.duration)
              }}
              onEnded={() => show((active + 1) % HUD.length)}
            />
          </motion.div>
        </div>

        <div className="hud-tabs">
          {HUD.map((h, i) => (
            <button key={h.title} aria-pressed={i === active} onClick={() => show(i)}>
              <i aria-hidden><b style={{ transform: `scaleX(${i === active ? progress : 0})` }} /></i>
              <strong>{h.title}</strong>
              <span>{h.body}</span>
            </button>
          ))}
        </div>
        {!reduced && (
          <button className="hud-pause" onClick={() => setPaused((p) => !p)}>
            {paused ? <Play size={16} /> : <Pause size={16} />} {paused ? 'Play demo' : 'Pause demo'}
          </button>
        )}
      </div>
    </section>
  )
}
