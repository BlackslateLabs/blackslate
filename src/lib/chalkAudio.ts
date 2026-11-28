/**
 * Procedural chalk sounds. Nothing is downloaded: every sound is shaped noise.
 * The AudioContext is created inside the first user gesture (unlock), as the
 * browser autoplay policies require.
 */

const MUTE_KEY = 'bs-muted'

let ctx: AudioContext | null = null
let master: GainNode | null = null
let clicks: AudioBuffer | null = null
let soft: AudioBuffer | null = null

let muted = readMuted()
const listeners = new Set<() => void>()

function readMuted() {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * Stick-slip: chalk catches and releases on the board in tiny clicks.
 * Medium density, with the loudest clicks capped so it never gets spiky.
 */
function makeClicks(c: AudioContext) {
  const len = c.sampleRate * 2
  const buf = c.createBuffer(1, len, c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.035
  const p = 340 / c.sampleRate
  for (let i = 0; i < len; i++) {
    if (Math.random() >= p) continue
    const a = 0.25 + Math.random() * 0.75
    const n = 25 + Math.floor(Math.random() * 45)
    for (let k = 0; k < n && i + k < len; k++) data[i + k] += (Math.random() * 2 - 1) * a * Math.exp(-k / (n / 3.5))
  }
  return buf
}

function makeSoft(c: AudioContext) {
  const len = c.sampleRate * 2
  const buf = c.createBuffer(1, len, c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  return buf
}

export function unlock() {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = muted ? 0 : 1
    master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination)
    clicks = makeClicks(ctx)
    soft = makeSoft(ctx)
  }
  if (ctx.state === 'suspended') void ctx.resume()
}

export function isMuted() {
  return muted
}

export function setMuted(next: boolean) {
  muted = next
  try {
    localStorage.setItem(MUTE_KEY, next ? '1' : '0')
  } catch {
    /* private mode: keep it in memory */
  }
  if (ctx && master) master.gain.setTargetAtTime(next ? 0 : 1, ctx.currentTime, 0.02)
  listeners.forEach((l) => l())
}

export function subscribeMuted(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

// ---------- scratch: a continuous voice driven by stroke speed ----------

type Scratch = { src: AudioBufferSourceNode; grit: BiquadFilterNode; gain: GainNode }
let scratch: Scratch | null = null

function filter(c: AudioContext, type: BiquadFilterType, freq: number, q: number) {
  const f = c.createBiquadFilter()
  f.type = type
  f.frequency.value = freq
  f.Q.value = q
  return f
}

function level(c: AudioContext, value: number) {
  const g = c.createGain()
  g.gain.value = value
  return g
}

/**
 * Three bands from the same clicks: a low resonant "body" (the hollow board),
 * a coarse mid "grit" that rises with speed, and a quieter bright top.
 */
export function scratchStart() {
  if (!ctx || !master || !clicks || scratch) return
  const src = ctx.createBufferSource()
  src.buffer = clicks
  src.loop = true
  const gain = ctx.createGain()
  gain.gain.value = 0
  const mix = filter(ctx, 'lowpass', 4500, 0.7)

  src.connect(filter(ctx, 'bandpass', 320, 4)).connect(level(ctx, 1.8)).connect(mix)
  const grit = filter(ctx, 'bandpass', 1100, 0.8)
  src.connect(grit).connect(level(ctx, 1)).connect(mix)
  src.connect(filter(ctx, 'bandpass', 1800, 1.2)).connect(level(ctx, 0.35)).connect(mix)

  mix.connect(gain).connect(master)
  src.start(0, Math.random() * 1.5)
  scratch = { src, grit, gain }
}

/** intensity 0..1, usually derived from pointer or tween speed. */
export function scratchSet(intensity: number) {
  if (!ctx || !scratch) return
  const i = Math.max(0, Math.min(1, intensity))
  const t = ctx.currentTime
  scratch.gain.gain.setTargetAtTime(i * 0.8, t, 0.02)
  // Faster strokes play the clicks faster and push the grit up.
  scratch.src.playbackRate.setTargetAtTime(0.65 + i * 0.5, t, 0.04)
  scratch.grit.frequency.setTargetAtTime(900 + i * 700, t, 0.05)
}

export function scratchStop() {
  if (!ctx || !scratch) return
  const s = scratch
  scratch = null
  s.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.03)
  s.src.stop(ctx.currentTime + 0.25)
}

// ---------- one-shots ----------

/** The click of chalk meeting the board. */
export function tap(strength = 1) {
  if (!ctx || !master || !soft) return
  const t = ctx.currentTime
  const src = ctx.createBufferSource()
  src.buffer = soft
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = 1400 + Math.random() * 600
  band.Q.value = 1.2
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.5 * strength, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.05)
  src.connect(band).connect(g).connect(master)
  src.start(t, Math.random())
  src.stop(t + 0.06)

  const thump = ctx.createOscillator()
  thump.frequency.setValueAtTime(190, t)
  thump.frequency.exponentialRampToValueAtTime(80, t + 0.07)
  const tg = ctx.createGain()
  tg.gain.setValueAtTime(0.35 * strength, t)
  tg.gain.exponentialRampToValueAtTime(0.001, t + 0.08)
  thump.connect(tg).connect(master)
  thump.start(t)
  thump.stop(t + 0.09)
}

/** A felt eraser dragged across the board. */
export function whoosh(duration = 0.6) {
  if (!ctx || !master || !soft) return
  const t = ctx.currentTime
  const src = ctx.createBufferSource()
  src.buffer = soft
  src.loop = true
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.Q.value = 0.7
  lp.frequency.setValueAtTime(350, t)
  lp.frequency.linearRampToValueAtTime(1900, t + duration * 0.45)
  lp.frequency.linearRampToValueAtTime(500, t + duration)
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.001, t)
  g.gain.linearRampToValueAtTime(0.45, t + duration * 0.2)
  g.gain.linearRampToValueAtTime(0.3, t + duration * 0.75)
  g.gain.linearRampToValueAtTime(0.001, t + duration)
  src.connect(lp).connect(g).connect(master)
  src.start(t, Math.random())
  src.stop(t + duration + 0.05)
}
