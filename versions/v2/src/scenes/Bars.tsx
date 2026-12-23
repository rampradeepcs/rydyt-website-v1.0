import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { asset } from '../lib/asset'
import { HUD } from '../content'

/* Out-of-focus road lights behind the bike: [x, y, radius, kind] */
const LIGHTS: [number, number, number, 'a' | 'r' | 'w'][] = [
  [90, 210, 46, 'a'], [250, 150, 38, 'a'], [372, 118, 30, 'a'], [470, 96, 23, 'a'], [548, 82, 17, 'a'], [606, 74, 12, 'a'],
  [1510, 190, 50, 'a'], [1352, 140, 40, 'a'], [1230, 112, 30, 'a'], [1132, 92, 22, 'a'], [1054, 80, 16, 'a'], [996, 74, 11, 'a'],
  [690, 128, 15, 'r'], [738, 128, 15, 'r'], [806, 104, 10, 'r'], [836, 104, 10, 'r'], [872, 92, 7, 'r'], [892, 92, 7, 'r'],
  [930, 118, 13, 'w'], [972, 118, 13, 'w'],
]

function Handlebar() {
  return (
    <svg className="bars-art" viewBox="0 0 1600 900" aria-hidden>
      <defs>
        <linearGradient id="tube" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0c0d16" /><stop offset=".18" stopColor="#8a8fa6" /><stop offset=".36" stopColor="#3a3d50" /><stop offset="1" stopColor="#07080e" />
        </linearGradient>
        <linearGradient id="tank" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7d1218" /><stop offset=".25" stopColor="#3d0a10" /><stop offset="1" stopColor="#0c0710" /></linearGradient>
        <linearGradient id="yoke" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#474b61" /><stop offset="1" stopColor="#14151f" /></linearGradient>
        <linearGradient id="glass" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#28305a" /><stop offset="1" stopColor="#0d0f1e" /></linearGradient>
        <radialGradient id="hl"><stop offset="0" stopColor="#fff3d6" /><stop offset=".3" stopColor="#ffd58a" stopOpacity=".8" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0" /></radialGradient>
        {[['a', '#ffb03a'], ['r', '#ff3a36'], ['w', '#fff0d0']].map(([k, c]) => (
          <radialGradient key={k} id={`bk-${k}`}><stop offset="0" stopColor={c} stopOpacity=".5" /><stop offset=".8" stopColor={c} stopOpacity=".72" /><stop offset=".93" stopColor={c} stopOpacity=".95" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
        ))}
        <linearGradient id="far" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#14152e" stopOpacity="0" /><stop offset=".6" stopColor="#262a56" /><stop offset="1" stopColor="#0b0c16" stopOpacity="0" /></linearGradient>
        <clipPath id="mirL"><rect x="62" y="262" width="250" height="150" rx="62" /></clipPath>
        <clipPath id="mirR"><rect x="1288" y="262" width="250" height="150" rx="62" /></clipPath>
      </defs>

      <rect y="-60" width="1600" height="560" fill="url(#far)" />
      <path d="M0 196 C180 120 300 176 470 128 S690 96 800 100 S1120 86 1260 140 S1470 120 1600 180 V420 H0Z" fill="#0d0e1c" opacity=".8" />
      {LIGHTS.map(([x, y, r, k], i) => <circle key={i} cx={x} cy={y} r={r} fill={`url(#bk-${k})`} opacity={k === 'a' ? 0.55 : 0.9} />)}

      {/* mirrors, with the riders behind you in them */}
      {(['L', 'R'] as const).map((side) => {
        const x = side === 'L' ? 62 : 1288
        return (
          <g key={side}>
            <path d={side === 'L' ? 'M196 408 C214 520 268 590 330 640' : 'M1404 408 C1386 520 1332 590 1270 640'} stroke="#05060b" strokeWidth="19" fill="none" strokeLinecap="round" />
            <path d={side === 'L' ? 'M191 412 C208 520 262 588 322 636' : 'M1399 412 C1381 520 1327 588 1265 636'} stroke="#565b74" strokeWidth="3" fill="none" strokeLinecap="round" />
            <rect x={x - 11} y="251" width="272" height="172" rx="72" fill="#05060b" />
            <rect x={x - 8} y="254" width="266" height="166" rx="70" fill="none" stroke="#4d526b" strokeWidth="2.5" />
            <g clipPath={`url(#mir${side})`}>
              <rect x={x} y="262" width="250" height="150" fill="url(#glass)" />
              <path d={`M${x} 412 L${x + 112} 326 H${x + 138} L${x + 250} 412Z`} fill="#090a14" />
              <path d={`M${x} 332 C${x + 60} 306 ${x + 90} 322 ${x + 125} 318 S${x + 200} 300 ${x + 250} 330 V326 H${x}Z`} fill="#0b0d1a" />
              <circle cx={x + (side === 'L' ? 92 : 158)} cy="362" r="38" fill="url(#hl)" />
              <circle cx={x + (side === 'L' ? 138 : 112)} cy="343" r="21" fill="url(#hl)" />
              <path d={`M${x + 30} 262 L${x + 88} 262 L${x + 30} 412 L${x - 28} 412Z`} fill="#fff" opacity=".045" />
            </g>
          </g>
        )
      })}

      {/* tank */}
      <path d="M470 900 C480 800 590 748 800 748 S1120 800 1130 900Z" fill="url(#tank)" />
      <path d="M516 858 C552 800 640 766 800 766 S1048 800 1084 858" stroke="#e2434a" strokeWidth="3" fill="none" opacity=".75" />
      <ellipse cx="800" cy="856" rx="86" ry="30" fill="#0a0a12" stroke="#767b93" strokeWidth="4" />
      <ellipse cx="800" cy="852" rx="60" ry="19" fill="#1a1b28" stroke="#3c4056" strokeWidth="2" />
      <rect x="790" y="845" width="20" height="8" rx="4" fill="#05060b" />

      {/* yoke, forks and bar clamps */}
      <path d="M560 668 Q800 630 1040 668 L1010 742 Q800 776 590 742Z" fill="url(#yoke)" stroke="#5d627c" strokeWidth="2" />
      {[622, 978].map((x) => <g key={x}><circle cx={x} cy="704" r="31" fill="#0b0c14" stroke="#81869f" strokeWidth="4" /><path d={`M${x - 11} 704 l5.5 -9.5 h11 l5.5 9.5 l-5.5 9.5 h-11Z`} fill="#3f435a" /></g>)}

      <path d="M112 742 C196 716 262 676 372 654 C520 624 640 622 800 622 S1080 624 1228 654 C1338 676 1404 716 1488 742" stroke="#04050a" strokeWidth="50" fill="none" strokeLinecap="round" />
      <path d="M112 742 C196 716 262 676 372 654 C520 624 640 622 800 622 S1080 624 1228 654 C1338 676 1404 716 1488 742" stroke="#363a4d" strokeWidth="40" fill="none" strokeLinecap="round" />
      <path d="M300 662 C500 612 640 610 800 610 S1100 612 1300 662" stroke="#a7abc0" strokeWidth="4" fill="none" opacity=".75" />

      {/* grips, switchgear, levers */}
      {[1, -1].map((m) => (
        <g key={m} transform={m === 1 ? undefined : 'translate(1600 0) scale(-1 1)'}>
          <path d="M-20 790 L228 708" stroke="#04050a" strokeWidth="76" strokeLinecap="round" />
          <path d="M-20 790 L228 708" stroke="#171824" strokeWidth="64" strokeLinecap="round" />
          {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${8 + i * 19} ${752 - i * 6.3} l19 56`} stroke="#2c2e40" strokeWidth="5" strokeLinecap="round" />)}
          <path d="M-20 757 L218 677" stroke="#6a6f8a" strokeWidth="3" opacity=".7" />
          <path d="M232 660 L322 632 L344 698 L254 730Z" fill="#0e0f18" stroke="#474b62" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="282" cy="676" r="10" fill={m === 1 ? '#ffb03a' : '#db1a22'} />
          <rect x="300" y="664" width="22" height="11" rx="3" fill="#53586f" transform="rotate(-17 311 669)" />
          <path d="M340 628 C250 634 130 652 18 706" stroke="#04050a" strokeWidth="21" fill="none" strokeLinecap="round" />
          <path d="M340 625 C250 631 130 649 18 703" stroke="#878ca4" strokeWidth="9" fill="none" strokeLinecap="round" />
        </g>
      ))}

      {/* cables */}
      <path d="M340 640 C420 780 520 770 600 748 M1260 640 C1180 780 1080 770 1000 748" stroke="#04050a" strokeWidth="11" fill="none" />
      <path d="M352 646 C430 766 520 762 596 742 M1248 646 C1170 766 1080 762 1004 742" stroke="#3d4155" strokeWidth="2" fill="none" />

      {/* phone clamp */}
      <path d="M752 560 H848 L870 640 H730Z" fill="#0d0e17" stroke="#5a5f78" strokeWidth="2.5" />
      <rect x="716" y="602" width="168" height="46" rx="14" fill="#191a27" stroke="#6f748e" strokeWidth="2.5" />
      <circle cx="744" cy="625" r="8" fill="#6f748e" /><circle cx="856" cy="625" r="8" fill="#6f748e" />
    </svg>
  )
}

export default function Bars() {
  const stage = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const inView = useInView(stage, { margin: '100px' })
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const stopped = paused || !!reduced

  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'center center'] })
  const rotate = useTransform(scrollYProgress, [0.45, 0.95], [-90, 0])
  const y = useTransform(scrollYProgress, [0.45, 0.95], ['-46%', '0%'])
  const scale = useTransform(scrollYProgress, [0.45, 0.95], [0.62, 1])

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (inView && !stopped) v.play().catch(() => {})
    else v.pause()
  }, [inView, stopped, active])

  return (
    <section className="bars" id="bars">
      <div className="wrap bars-head">
        <h2>Clamp it on. Gloves stay on.</h2>
        <p>Turn the phone sideways and Rydyt drops everything you don’t need at speed. What’s left is big, high contrast and within reach of a thumb.</p>
      </div>
      <div className="bars-stage" ref={stage}>
        <Handlebar />
        <motion.div className="phone" style={reduced ? undefined : { rotate, y, scale }}>
          <video
            ref={video}
            key={HUD[active].video}
            src={asset(HUD[active].video)}
            muted
            playsInline
            preload="metadata"
            aria-label={`Rydyt on the handlebar, showing ${HUD[active].title.toLowerCase()}`}
            onEnded={() => setActive((active + 1) % HUD.length)}
          />
        </motion.div>
      </div>
      <div className="wrap bars-tabs">
        {HUD.map((h, i) => (
          <button key={h.title} aria-pressed={i === active} onClick={() => setActive(i)}>
            <b>{h.title}</b><span>{h.body}</span>
          </button>
        ))}
      </div>
      {!reduced && (
        <div className="wrap">
          <button className="quiet" onClick={() => setPaused((p) => !p)}>
            {paused ? <Play size={17} /> : <Pause size={17} />} {paused ? 'Play the demo' : 'Pause the demo'}
          </button>
        </div>
      )}
    </section>
  )
}
