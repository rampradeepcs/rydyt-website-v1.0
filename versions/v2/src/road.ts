/**
 * The road: a small perspective renderer drawn on a 2D canvas.
 * Units are metres. The camera sits on the last bike, riding on the left.
 */

type RGB = [number, number, number]

export type Palette = {
  sky: [number, string][]
  sun: string
  sunGlow: RGB
  sunY: number // height above the horizon, as a share of canvas height
  sunR: number
  ridges: string[]
  ground: [string, string]
  road: [string, string]
  haze: RGB
  silhouette: string
  rim: string
  beam: number
}

export const DUSK: Palette = {
  sky: [[0, '#0f1230'], [0.42, '#2c2450'], [0.7, '#7a2f4f'], [0.88, '#d9502f'], [1, '#ffb057']],
  sun: '#ffd9a0',
  sunGlow: [255, 140, 60],
  sunY: 0.012,
  sunR: 0.05,
  ridges: ['#6b2d4c', '#3f2142', '#1d1530'],
  ground: ['#2a1a30', '#0b0c16'],
  road: ['#4a2f42', '#14151f'],
  haze: [255, 130, 70],
  silhouette: '#0d0b18',
  rim: '#ff9a52',
  beam: 0.2,
}

export const DAWN: Palette = {
  sky: [[0, '#1b2a55'], [0.35, '#4a4f86'], [0.62, '#b0688a'], [0.82, '#f39a7a'], [1, '#ffe0a6']],
  sun: '#fff3d2',
  sunGlow: [255, 205, 140],
  sunY: 0.1,
  sunR: 0.075,
  ridges: ['#a0607f', '#5b4470', '#2b2a4c'],
  ground: ['#4d3a55', '#15162a'],
  road: ['#7b5a69', '#23243a'],
  haze: [255, 200, 150],
  silhouette: '#17162c',
  rim: '#ffd9a0',
  beam: 0.06,
}

type Rider = { name: string; d: number; x: number; jacket: string; helmet: string; bags: boolean; tag: number }

export const PACK: Rider[] = [
  { name: 'Kiran', d: 11.5, x: -2.75, jacket: '#1a1b28', helmet: '#c9c4bb', bags: true, tag: 0.55 },
  { name: 'Ram', d: 16, x: -0.75, jacket: '#262232', helmet: '#b3161d', bags: false, tag: 0.5 },
  { name: 'Ravi', d: 23, x: -2.6, jacket: '#20283a', helmet: '#d98a2b', bags: true, tag: 1.35 },
  { name: 'Meera', d: 31, x: -0.8, jacket: '#2c2433', helmet: '#8f95ab', bags: false, tag: 1.75 },
  { name: 'Arjun', d: 40, x: -2.5, jacket: '#1b2230', helmet: '#c9c4bb', bags: false, tag: 2.9 },
]

export type RoadState = { speed: number; gap: number }

type Options = {
  palette: Palette
  horizon: number
  centre: () => number // vanishing point, as a share of width
  tags?: boolean
  intro?: boolean
  onState?: (s: RoadState) => void
}

const rgba = ([r, g, b]: RGB, a: number) => `rgba(${r},${g},${b},${a})`
const noise = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s) }

/* Where the road bends, as a lateral offset per metre travelled. */
const bend = (s: number) => 24 * Math.sin(s / 170) + 9 * Math.sin(s / 71)
const bendSlope = (s: number) => (24 / 170) * Math.cos(s / 170) + (9 / 71) * Math.cos(s / 71)

export function createRoad(canvas: HTMLCanvasElement, opts: Options) {
  const ctx = canvas.getContext('2d')!
  const p = opts.palette
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let W = 0, H = 0, F = 0, hz = 0, cx = 0
  let s = 40 // metres travelled
  let speed = 72
  let gap = opts.intro && !still ? 260 : 0
  let holding = false
  let engaged = false
  let raf = 0
  let last = 0
  let visible = true
  let clock = 0

  const camH = 1.72
  const camX = -1.9

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = canvas.clientWidth
    H = canvas.clientHeight
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    F = Math.min(H * 0.95, Math.max(W * 0.95, H * 0.6))
    hz = H * opts.horizon
    cx = W * opts.centre()
    draw()
  }

  const off = (z: number) => bend(s + z) - bend(s) - bendSlope(s) * z
  const sx = (x: number, z: number) => cx + ((x - camX + off(z)) * F) / z
  const sy = (y: number, z: number) => hz + ((camH - y) * F) / z
  const fade = (z: number) => Math.max(0, Math.min(1, 1 - (z - 40) / 420))

  const quad = (x0: number, x1: number, z0: number, z1: number) => {
    ctx.beginPath()
    ctx.moveTo(sx(x0, z0), sy(0, z0))
    ctx.lineTo(sx(x1, z0), sy(0, z0))
    ctx.lineTo(sx(x1, z1), sy(0, z1))
    ctx.lineTo(sx(x0, z1), sy(0, z1))
    ctx.closePath()
  }

  const DEPTHS: number[] = []
  for (let z = 1.1; z < 900; z *= 1.09) DEPTHS.push(z)

  const ribbon = (x0: number, x1: number, y0 = 0, y1 = 0) => {
    ctx.beginPath()
    DEPTHS.forEach((z, i) => (i ? ctx.lineTo(sx(x0, z), sy(y0, z)) : ctx.moveTo(sx(x0, z), sy(y0, z))))
    for (let i = DEPTHS.length - 1; i >= 0; i--) ctx.lineTo(sx(x1, DEPTHS[i]), sy(y1, DEPTHS[i]))
    ctx.closePath()
  }

  function sky(turn: number) {
    const g = ctx.createLinearGradient(0, 0, 0, hz)
    p.sky.forEach(([o, c]) => g.addColorStop(o, c))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, hz + 2)

    const x = cx + turn * 0.5
    const y = hz - p.sunY * H
    const r = p.sunR * H
    const glow = ctx.createRadialGradient(x, y, r * 0.5, x, y, H * 0.62)
    glow.addColorStop(0, rgba(p.sunGlow, 0.75))
    glow.addColorStop(0.3, rgba(p.sunGlow, 0.24))
    glow.addColorStop(1, rgba(p.sunGlow, 0))
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, W, hz + 2)
    ctx.fillStyle = p.sun
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()

    p.ridges.forEach((c, i) => {
      const k = [0.55, 0.8, 1.1][i]
      const amp = H * [0.115, 0.075, 0.042][i]
      const shift = turn * k + i * 700
      ctx.beginPath()
      ctx.moveTo(0, hz + 2)
      for (let px = 0; px <= W + 6; px += 6) {
        const u = (px - cx - shift) / (H * [0.42, 0.3, 0.2][i])
        /* a valley opens where the road goes, so the sun sits between hills */
        const open = Math.min(1, Math.abs(px - cx - turn * 0.5) / (H * 0.62))
        const h = 0.55 + 0.3 * Math.sin(u) + 0.16 * Math.sin(u * 2.3 + 1.7) + 0.08 * Math.abs(Math.sin(u * 5.1)) + 0.035 * Math.sin(u * 13)
        ctx.lineTo(px, hz - Math.max(0.03, h) * amp * (0.35 + 0.95 * open))
      }
      ctx.lineTo(W + 6, hz + 2)
      ctx.closePath()
      ctx.fillStyle = c
      ctx.fill()
    })
  }

  function ground() {
    const g = ctx.createLinearGradient(0, hz, 0, H)
    g.addColorStop(0, p.ground[0])
    g.addColorStop(0.4, p.ground[1])
    ctx.fillStyle = g
    ctx.fillRect(0, hz, W, H - hz)

    ribbon(-4.6, 4.6)
    ctx.fillStyle = p.silhouette
    ctx.globalAlpha = 0.6
    ctx.fill()
    ctx.globalAlpha = 1
    ribbon(-3.8, 3.8)
    const r = ctx.createLinearGradient(0, hz, 0, H)
    r.addColorStop(0, p.road[0])
    r.addColorStop(0.3, p.road[1])
    ctx.fillStyle = r
    ctx.fill()

    /* repaired tar and joints give the surface its speed */
    for (let k = Math.floor(s / 7); k < (s + 110) / 7; k++) {
      const z = k * 7 - s
      if (z < 1.3) continue
      const n = noise(k)
      quad(-3.6 + n * 5, -3.6 + n * 5 + 0.8 + noise(k + 9) * 1.7, z, z + 0.6 + noise(k + 4) * 3)
      ctx.fillStyle = n > 0.5 ? 'rgba(255,255,255,0.022)' : 'rgba(0,0,0,0.2)'
      ctx.fill()
    }

    /* last light lying along the asphalt */
    const lx = sx(-0.4, 300)
    const sheen = ctx.createRadialGradient(lx, hz, 0, lx, hz, H * 0.42)
    sheen.addColorStop(0, rgba(p.haze, 0.55))
    sheen.addColorStop(1, rgba(p.haze, 0))
    ribbon(-3.8, 3.8)
    ctx.fillStyle = sheen
    ctx.fill()

    ctx.fillStyle = 'rgba(242,234,220,0.72)'
    ribbon(-3.55, -3.42)
    ctx.fill()
    ribbon(3.42, 3.55)
    ctx.fill()
    for (let k = Math.floor(s / 9); k < (s + 300) / 9; k++) {
      const z0 = Math.max(1.1, k * 9 - s)
      const z1 = k * 9 + 3.4 - s
      if (z1 < 1.2) continue
      quad(-0.07, 0.07, z0, z1)
      ctx.fillStyle = `rgba(242,234,220,${0.85 * fade(z0)})`
      ctx.fill()
    }

    /* our own headlight */
    const by = sy(0, 7)
    ctx.save()
    ctx.translate(sx(-1.9, 7), by)
    ctx.scale(1, 0.42)
    const beam = ctx.createRadialGradient(0, 0, 0, 0, 0, F * 0.52)
    beam.addColorStop(0, `rgba(255,226,170,${p.beam})`)
    beam.addColorStop(1, 'rgba(255,226,170,0)')
    ctx.fillStyle = beam
    ctx.fillRect(-W, -H, W * 2, H * 3)
    ctx.restore()
  }

  function palm(x: number, z: number, seed: number) {
    const k = F / z
    if (k * 10 < 5) return
    const h = 7 + noise(seed) * 4
    const bx = sx(x, z)
    const lean = (noise(seed + 2) - 0.5) * 3
    const tx = bx + lean * k
    const ty = sy(h, z)
    ctx.strokeStyle = p.silhouette
    ctx.lineCap = 'round'
    ctx.lineWidth = Math.max(0.8, 0.26 * k)
    ctx.beginPath()
    ctx.moveTo(bx, sy(0, z))
    ctx.quadraticCurveTo(bx, sy(h * 0.55, z), tx, ty)
    ctx.stroke()
    /* coconut fronds: tapered, drooping, with hanging leaflets up close */
    const sway = Math.sin(clock * 0.9 + seed) * 0.06
    ctx.fillStyle = p.silhouette
    for (let i = 0; i < 11; i++) {
      const u = i / 10
      const a = -Math.PI * (-0.1 + u * 1.2) + sway
      const l = (2.5 + noise(seed + i * 3) * 1.1) * k
      const ex = tx + Math.cos(a) * l
      const ey = ty + Math.sin(a) * l * 0.5 + (0.55 + 0.7 * Math.abs(Math.cos(a))) * k
      const mx = tx + Math.cos(a) * l * 0.5
      const my = ty + Math.sin(a) * l * 0.72 - 0.25 * k
      ctx.beginPath()
      ctx.moveTo(tx, ty)
      ctx.quadraticCurveTo(mx, my, ex, ey)
      ctx.quadraticCurveTo(mx, my + 0.42 * k, tx, ty + 0.12 * k)
      ctx.fill()
      if (k < 13) continue
      ctx.lineWidth = Math.max(0.8, 0.045 * k)
      ctx.beginPath()
      for (let j = 2; j < 12; j++) {
        const q = j / 12
        const qx = (1 - q) * (1 - q) * tx + 2 * q * (1 - q) * mx + q * q * ex
        const qy = (1 - q) * (1 - q) * ty + 2 * q * (1 - q) * my + q * q * ey
        ctx.moveTo(qx, qy)
        ctx.lineTo(qx + Math.cos(a) * 0.3 * k, qy + (0.75 - 0.4 * q) * k)
      }
      ctx.stroke()
    }
  }

  function roadside() {
    const far = 330
    for (let k = Math.floor((s + far) / 11); k > (s + 5) / 11; k--) {
      const z = k * 11 - s
      const n = noise(k * 3.3)
      if (n > 0.52) palm(-8 - noise(k) * 16, z, k)
      if (noise(k * 7.7) > 0.6) palm(9 + noise(k + 5) * 18, z, k + 50)
    }

    /* power line on the left */
    const poles: [number, number, number][] = []
    for (let k = Math.floor((s + 420) / 42); k > (s + 2) / 42; k--) {
      const z = k * 42 - s
      const x = sx(-6.6, z)
      const top = sy(7.6, z)
      const w = F / z
      ctx.strokeStyle = p.silhouette
      ctx.lineCap = 'butt'
      ctx.lineWidth = Math.max(0.7, 0.16 * w)
      ctx.beginPath()
      ctx.moveTo(x, sy(0, z))
      ctx.lineTo(x, top)
      ctx.moveTo(x - 0.95 * w, top + 0.5 * w)
      ctx.lineTo(x + 0.95 * w, top + 0.5 * w)
      ctx.stroke()
      poles.push([x, top + 0.5 * w, w])
    }
    ctx.lineWidth = 1
    for (let i = 1; i < poles.length; i++) {
      for (const o of [-0.85, 0, 0.85]) {
        const [x0, y0, w0] = poles[i - 1]
        const [x1, y1, w1] = poles[i]
        ctx.beginPath()
        ctx.moveTo(x0 + o * w0, y0)
        ctx.quadraticCurveTo((x0 + x1) / 2 + (o * (w0 + w1)) / 2, (y0 + y1) / 2 + 0.7 * w1, x1 + o * w1, y1)
        ctx.stroke()
      }
    }

    /* crash barrier on the right */
    ribbon(4.35, 4.35, 0.42, 0.78)
    ctx.fillStyle = '#3b3148'
    ctx.fill()
    ribbon(4.35, 4.35, 0.7, 0.78)
    ctx.fillStyle = p.rim
    ctx.globalAlpha = 0.5
    ctx.fill()
    ctx.globalAlpha = 1
    for (let k = Math.floor((s + 150) / 4); k > (s + 1.4) / 4; k--) {
      const z = k * 4 - s
      const w = F / z
      ctx.fillStyle = p.silhouette
      ctx.fillRect(sx(4.35, z) - 0.06 * w, sy(0.62, z), 0.12 * w, 0.62 * w)
      if (k % 4 === 0) {
        ctx.fillStyle = `rgba(255,190,90,${0.95 * fade(z)})`
        ctx.fillRect(sx(4.33, z) - 0.07 * w, sy(0.96, z), 0.14 * w, 0.12 * w)
      }
    }

    /* Indian kilometre stones: white, yellow cap for a national highway */
    for (let k = Math.floor((s + 240) / 90); k > (s + 2) / 90; k--) {
      const z = k * 90 - s
      const w = F / z
      const x = sx(-4.9, z)
      const b = sy(0, z)
      ctx.fillStyle = '#d8d0c2'
      ctx.fillRect(x - 0.27 * w, b - 0.62 * w, 0.54 * w, 0.62 * w)
      ctx.fillStyle = '#eaa91f'
      ctx.beginPath()
      ctx.arc(x, b - 0.6 * w, 0.27 * w, Math.PI, 0)
      ctx.fill()
      if (w > 26) {
        ctx.fillStyle = '#1a1722'
        ctx.textAlign = 'center'
        ctx.font = `700 ${0.2 * w}px Archivo, sans-serif`
        ctx.fillText(String(200 - (k % 180)), x, b - 0.2 * w)
      }
    }
  }

  function bike(r: Rider, z: number, i: number) {
    const k = F / z
    if (k < 1.1) {
      ctx.fillStyle = '#ff3b3b'
      ctx.beginPath()
      ctx.arc(sx(r.x, z), sy(0.9, z), 1.5, 0, 7)
      ctx.fill()
      return
    }
    const wob = Math.sin(clock * 1.1 + i * 2) * 0.1
    const x = sx(r.x + wob, z)
    const y = sy(0, z)
    const curve = (off(z + 8) - 2 * off(z) + off(Math.max(1, z - 8))) / 64
    const lean = Math.max(-0.24, Math.min(0.24, curve * 95)) + Math.cos(clock * 1.1 + i * 2) * 0.012

    /* tail-light on the tarmac */
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(0.55, 1)
    const spill = ctx.createRadialGradient(0, 0.25 * k, 0, 0, 0.25 * k, 1.7 * k)
    spill.addColorStop(0, 'rgba(255,40,40,0.4)')
    spill.addColorStop(1, 'rgba(255,40,40,0)')
    ctx.fillStyle = spill
    ctx.fillRect(-2 * k, 0, 4 * k, 2 * k)
    ctx.restore()

    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(lean)
    ctx.scale(k, -k)
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    const dark = '#090a11'
    const box = (x0: number, y0: number, w: number, h: number, rad: number, c: string) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.roundRect(x0, y0, w, h, rad)
      ctx.fill()
    }
    const limb = (pts: number[], w: number, c: string) => {
      ctx.strokeStyle = c
      ctx.lineWidth = w
      ctx.beginPath()
      ctx.moveTo(pts[0], pts[1])
      for (let j = 2; j < pts.length; j += 2) ctx.lineTo(pts[j], pts[j + 1])
      ctx.stroke()
    }

    ctx.fillStyle = 'rgba(0,0,0,0.45)'
    ctx.beginPath()
    ctx.ellipse(0, 0, 0.5, 0.05, 0, 0, 7)
    ctx.fill()

    box(-0.09, 0, 0.18, 0.64, 0.08, dark)
    limb([0.2, 0.34, 0.24, 0.66], 0.11, '#2a2b38') // exhaust
    limb([-0.17, 0.95, -0.31, 0.86, -0.25, 0.4], 0.15, r.jacket) // legs
    limb([0.17, 0.95, 0.31, 0.86, 0.25, 0.4], 0.15, r.jacket)
    limb([-0.25, 0.42, -0.27, 0.36], 0.13, dark)
    limb([0.25, 0.42, 0.27, 0.36], 0.13, dark)
    limb([-0.42, 1.06, 0.42, 1.06], 0.045, dark) // bars
    limb([-0.4, 1.08, -0.5, 1.3], 0.025, dark)
    limb([0.4, 1.08, 0.5, 1.3], 0.025, dark)
    box(-0.61, 1.26, 0.2, 0.13, 0.05, dark)
    box(0.41, 1.26, 0.2, 0.13, 0.05, dark)
    limb([-0.25, 1.36, -0.42, 1.18, -0.37, 1.07], 0.13, r.jacket) // arms
    limb([0.25, 1.36, 0.42, 1.18, 0.37, 1.07], 0.13, r.jacket)

    if (r.bags) {
      box(-0.53, 0.5, 0.3, 0.42, 0.05, '#3a3a49')
      box(0.23, 0.5, 0.3, 0.42, 0.05, '#3a3a49')
      box(-0.53, 0.83, 0.3, 0.035, 0.01, '#55556a')
      box(0.23, 0.83, 0.3, 0.035, 0.01, '#55556a')
    }

    ctx.fillStyle = r.jacket
    ctx.beginPath()
    ctx.moveTo(-0.19, 0.9)
    ctx.quadraticCurveTo(-0.2, 1.2, -0.3, 1.38)
    ctx.quadraticCurveTo(-0.24, 1.49, -0.09, 1.5)
    ctx.lineTo(0.09, 1.5)
    ctx.quadraticCurveTo(0.24, 1.49, 0.3, 1.38)
    ctx.quadraticCurveTo(0.2, 1.2, 0.19, 0.9)
    ctx.closePath()
    ctx.fill()
    limb([-0.21, 1.22, 0.21, 1.22], 0.028, 'rgba(235,228,215,0.75)') // reflective tape
    limb([0.02, 1.0, 0.02, 1.4], 0.012, 'rgba(0,0,0,0.35)')

    ctx.fillStyle = dark
    ctx.beginPath()
    ctx.moveTo(-0.17, 0.99)
    ctx.lineTo(0.17, 0.99)
    ctx.lineTo(0.11, 0.72)
    ctx.lineTo(-0.11, 0.72)
    ctx.closePath()
    ctx.fill()
    box(-0.115, 0.56, 0.23, 0.13, 0.015, '#cfc6b5') // plate
    limb([-0.27, 0.83, 0.27, 0.83], 0.02, dark)
    box(-0.31, 0.8, 0.07, 0.055, 0.02, '#b8741c')
    box(0.24, 0.8, 0.07, 0.055, 0.02, '#b8741c')

    ctx.fillStyle = r.helmet
    ctx.beginPath()
    ctx.ellipse(0, 1.65, 0.145, 0.17, 0, 0, 7)
    ctx.fill()
    ctx.fillStyle = 'rgba(8,8,16,0.45)'
    ctx.beginPath()
    ctx.ellipse(-0.035, 1.63, 0.115, 0.155, 0, 0, 7)
    ctx.fill()
    limb([-0.1, 1.53, 0.1, 1.53], 0.03, dark)

    /* low sun catching the edges */
    ctx.globalAlpha = 0.85
    ctx.strokeStyle = p.rim
    ctx.lineWidth = 0.022
    ctx.beginPath()
    ctx.ellipse(0, 1.65, 0.145, 0.17, 0, -0.5, 1.75)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0.13, 1.5)
    ctx.quadraticCurveTo(0.27, 1.49, 0.33, 1.39)
    ctx.lineTo(0.48, 1.19)
    ctx.stroke()
    ctx.globalAlpha = 1

    box(-0.115, 0.86, 0.23, 0.065, 0.03, '#ff3a36')
    box(-0.07, 0.875, 0.14, 0.032, 0.015, '#ffd0c4')
    ctx.restore()

    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    const gx = x + Math.sin(lean) * 0.9 * k
    const gy = y - 0.89 * k
    const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, 0.85 * k + 5)
    glow.addColorStop(0, 'rgba(255,60,50,0.6)')
    glow.addColorStop(0.35, 'rgba(255,30,40,0.17)')
    glow.addColorStop(1, 'rgba(255,30,40,0)')
    ctx.fillStyle = glow
    ctx.fillRect(gx - k - 6, gy - k - 6, 2 * k + 12, 2 * k + 12)
    ctx.restore()
  }

  function label(text: string, sub: string, x: number, y: number, stem: number, red = false, left = false) {
    const size = W < 700 ? 13 : 15
    ctx.font = `700 ${size}px Archivo, sans-serif`
    const w1 = ctx.measureText(text).width
    ctx.font = `500 ${size}px Archivo, sans-serif`
    const w2 = sub ? ctx.measureText(sub).width + 7 : 0
    const w = w1 + w2 + 20
    const h = size + 14
    const top = y - stem - h
    const flag = left ? x - w + 1.5 : x
    ctx.fillStyle = red ? '#db1a22' : '#f4ebdd'
    ctx.fillRect(x - 0.75, y - stem, 1.5, stem)
    ctx.beginPath()
    if (left) {
      ctx.moveTo(flag + 9, top)
      ctx.lineTo(x + 0.75, top)
      ctx.lineTo(x + 0.75, top + h)
      ctx.lineTo(flag, top + h)
      ctx.lineTo(flag, top + 9)
    } else {
      ctx.moveTo(x - 0.75, top)
      ctx.lineTo(x + w - 9, top)
      ctx.lineTo(x + w, top + 9)
      ctx.lineTo(x + w, top + h)
      ctx.lineTo(x - 0.75, top + h)
    }
    ctx.closePath()
    ctx.fill()
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = red ? '#fff' : '#14121f'
    ctx.font = `700 ${size}px Archivo, sans-serif`
    ctx.fillText(text, flag + 10, top + h / 2 + 1)
    if (sub) {
      ctx.fillStyle = red ? '#fff' : '#5a5063'
      ctx.font = `500 ${size}px Archivo, sans-serif`
      ctx.fillText(sub, flag + 10 + w1 + 7, top + h / 2 + 1)
    }
    ctx.textBaseline = 'alphabetic'
  }

  function draw() {
    if (!W || !H) return
    const turn = -bendSlope(s) * F * 0.9
    sky(turn)
    ground()
    roadside()
    for (let i = PACK.length - 1; i >= 0; i--) bike(PACK[i], PACK[i].d + gap, i)

    if (opts.tags) {
      if (gap > 45) {
        const z = PACK[0].d + gap
        label('Your group', `${Math.round(z)} m ahead`, sx(-1.7, z), sy(2, z), 46, true)
      } else {
        const alpha = Math.max(0, 1 - gap / 45)
        ctx.globalAlpha = alpha
        for (let i = PACK.length - 1; i >= 0; i--) {
          const r = PACK[i]
          const z = r.d + gap
          const small = W < 700
          if (small && i % 2 === 1) continue
          label(r.name, small ? '' : `${Math.round(z)} m`, sx(r.x, z), sy(1.88, z), 14 + r.tag * (small ? 34 : 38), false, r.x < -1.5)
        }
        ctx.globalAlpha = 1
      }
    }
  }

  function step(now: number) {
    raf = requestAnimationFrame(step)
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now
    clock += dt
    if (!engaged) {
      gap += (0 - gap) * dt * 1.5
      if (gap < 0.4) gap = 0
      speed += (72 + gap * 0.12 - speed) * dt * 3
    } else {
      const target = holding ? (gap > 1 ? 104 : 72) : 48
      speed += (target - speed) * dt * (holding ? 2.4 : 1.1)
      gap = Math.max(0, Math.min(380, gap + ((72 - speed) / 3.6) * dt * (holding ? 7 : 4.5)))
    }
    s += (speed / 3.6) * dt * 1.25
    draw()
    opts.onState?.({ speed, gap })
  }

  const start = () => {
    if (raf || still || !visible) return
    last = performance.now()
    raf = requestAnimationFrame(step)
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0 }

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop() })
  io.observe(canvas)
  document.fonts?.ready.then(() => still && draw())
  resize()
  start()

  return {
    hold(on: boolean) {
      if (still) return
      if (on) engaged = true
      holding = on
    },
    destroy() { stop(); ro.disconnect(); io.disconnect() },
  }
}
