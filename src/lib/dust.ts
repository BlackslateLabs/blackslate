/**
 * One full-screen canvas of chalk dust. Anything can call burst() to shed
 * particles at a viewport point; a few motes drift on their own.
 */

type Mote = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number }

const motes: Mote[] = []
let canvas: HTMLCanvasElement | null = null
let raf = 0
let ambient = 0
let lastAmbient = 0

const AMBIENT_MAX = matchMedia('(pointer: coarse)').matches ? 14 : 36

export function burst(x: number, y: number, count = 8, spread = 1) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2
    const s = (0.3 + Math.random() * 1.4) * spread
    motes.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.6 - 0.2, life: 0, max: 40 + Math.random() * 60, r: 0.6 + Math.random() * 1.4 })
  }
  wake()
}

function spawnAmbient(w: number, h: number) {
  motes.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.15, vy: -0.05 - Math.random() * 0.12, life: 0, max: 400 + Math.random() * 400, r: 0.5 + Math.random() * 1.1 })
  ambient++
}

function frame(now: number) {
  raf = 0
  if (!canvas) return
  const c = canvas.getContext('2d')
  if (!c) return
  const dpr = canvas.width / canvas.clientWidth || 1
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  c.setTransform(dpr, 0, 0, dpr, 0, 0)
  c.clearRect(0, 0, w, h)

  if (ambient < AMBIENT_MAX && now - lastAmbient > 120) {
    spawnAmbient(w, h)
    lastAmbient = now
  }

  for (let i = motes.length - 1; i >= 0; i--) {
    const m = motes[i]
    m.life++
    m.vy += m.max > 200 ? 0 : 0.035 // bursts fall, ambient floats
    m.vx *= 0.985
    m.x += m.vx
    m.y += m.vy
    const t = m.life / m.max
    if (t >= 1) {
      if (m.max > 200) ambient--
      motes.splice(i, 1)
      continue
    }
    const fade = m.max > 200 ? Math.sin(t * Math.PI) * 0.35 : (1 - t) * 0.8
    c.fillStyle = `rgba(242,239,230,${fade})`
    c.beginPath()
    c.arc(m.x, m.y, m.r, 0, Math.PI * 2)
    c.fill()
  }
  wake()
}

function wake() {
  if (!raf && canvas && !document.hidden) raf = requestAnimationFrame(frame)
}

export function attach(el: HTMLCanvasElement) {
  canvas = el
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    el.width = el.clientWidth * dpr
    el.height = el.clientHeight * dpr
  }
  resize()
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', wake)
  wake()
  return () => {
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', wake)
    cancelAnimationFrame(raf)
    raf = 0
    canvas = null
  }
}
