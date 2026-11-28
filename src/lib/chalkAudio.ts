/**
 * Procedural chalk sounds. Nothing is downloaded: every sound is shaped noise.
 * The AudioContext is created inside the first user gesture (unlock), as the
 * browser autoplay policies require.
 */

const MUTE_KEY = 'bs-muted'

let ctx: AudioContext | null = null
let master: GainNode | null = null
let crackle: AudioBuffer | null = null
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

/** White noise whose loudness jumps every few ms: the grain of chalk on slate. */
function makeCrackle(c: AudioContext) {
  const len = c.sampleRate * 2
  const buf = c.createBuffer(1, len, c.sampleRate)
  const data = buf.getChannelData(0)
  const grain = Math.floor(c.sampleRate * 0.003)
  let amp = 1
  for (let i = 0; i < len; i++) {
    if (i % grain === 0) amp = Math.random() < 0.06 ? 1.6 : 0.25 + Math.random() * 0.75
    data[i] = (Math.random() * 2 - 1) * amp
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
    master.connect(ctx.destination)
    crackle = makeCrackle(ctx)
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

type Scratch = { src: AudioBufferSourceNode; band: BiquadFilterNode; gain: GainNode }
let scratch: Scratch | null = null

export function scratchStart() {
  if (!ctx || !master || !crackle || scratch) return
  const src = ctx.createBufferSource()
  src.buffer = crackle
  src.loop = true
  src.loopStart = Math.random()
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = 2600
  band.Q.value = 0.9
  const hp = ctx.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 700
  const gain = ctx.createGain()
  gain.gain.value = 0
  src.connect(band).connect(hp).connect(gain).connect(master)
  src.start(0, Math.random() * 1.5)
  scratch = { src, band, gain }
}

/** intensity 0..1, usually derived from pointer or tween speed. */
export function scratchSet(intensity: number) {
  if (!ctx || !scratch) return
  const i = Math.max(0, Math.min(1, intensity))
  const t = ctx.currentTime
  scratch.gain.gain.setTargetAtTime(i * 0.32 * (0.75 + Math.random() * 0.5), t, 0.015)
  scratch.band.frequency.setTargetAtTime(1600 + i * 2800 + Math.random() * 400, t, 0.03)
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
