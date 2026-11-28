import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import { burst } from '../lib/dust'
import { scratchSet, scratchStart, scratchStop, unlock, whoosh } from '../lib/chalkAudio'

export type DrawBoardHandle = { erase: () => void; clear: () => void }

type Props = {
  ref?: Ref<DrawBoardHandle>
  /** Touch users must opt in, or they could never scroll past the hero. */
  enabled: boolean
  onStroke?: () => void
}

/** Lay a dry, broken chalk line between two points. */
function chalkLine(c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, w: number) {
  const dist = Math.hypot(x1 - x0, y1 - y0)
  const steps = Math.max(1, Math.ceil(dist / 1.1))
  for (let s = 0; s <= steps; s++) {
    const t = s / steps
    const x = x0 + (x1 - x0) * t
    const y = y0 + (y1 - y0) * t
    for (let k = 0; k < 4; k++) {
      c.globalAlpha = 0.12 + Math.random() * 0.55
      const sz = 0.5 + Math.random() * 1.5
      c.fillRect(x + (Math.random() - 0.5) * w, y + (Math.random() - 0.5) * w, sz, sz)
    }
  }
  c.globalAlpha = 1
}

export function DrawBoard({ ref, enabled, onStroke }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const erasing = useRef(false)

  useImperativeHandle(ref, () => ({
    clear() {
      const cv = canvasRef.current
      cv?.getContext('2d')?.clearRect(0, 0, cv.width, cv.height)
    },
    erase() {
      const cv = canvasRef.current
      const c = cv?.getContext('2d')
      if (!cv || !c || erasing.current) return
      erasing.current = true
      unlock()
      whoosh(0.65)
      const w = cv.clientWidth
      const h = cv.clientHeight
      const start = performance.now()
      let prev = -80
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 650)
        const x = -80 + (w + 160) * (1 - (1 - t) ** 2)
        c.save()
        c.globalCompositeOperation = 'destination-out'
        c.globalAlpha = 0.9
        c.fillRect(prev, 0, x - prev + 90, h)
        c.restore()
        if (Math.random() < 0.5) burst(x + 40, Math.random() * h, 3, 0.8)
        prev = x
        if (t < 1) requestAnimationFrame(step)
        else {
          c.clearRect(0, 0, w, h)
          erasing.current = false
        }
      }
      requestAnimationFrame(step)
    },
  }))

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const c = cv.getContext('2d')
    if (!c) return

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const keep = document.createElement('canvas')
      keep.width = cv.width
      keep.height = cv.height
      keep.getContext('2d')?.drawImage(cv, 0, 0)
      cv.width = cv.clientWidth * dpr
      cv.height = cv.clientHeight * dpr
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.drawImage(keep, 0, 0, keep.width / dpr, keep.height / dpr)
      c.fillStyle = '#F2EFE6'
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  useEffect(() => {
    const cv = canvasRef.current
    const c = cv?.getContext('2d')
    if (!cv || !c || !enabled) return

    let down = false
    let lx = 0
    let ly = 0
    let lt = 0

    const pos = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top] as const
    }
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      down = true
      cv.setPointerCapture(e.pointerId)
      ;[lx, ly] = pos(e)
      lt = performance.now()
      unlock()
      scratchStart()
      onStroke?.()
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      const [x, y] = pos(e)
      const now = performance.now()
      const speed = Math.hypot(x - lx, y - ly) / Math.max(1, now - lt)
      chalkLine(c, lx, ly, x, y, 3.2 + Math.min(2.5, speed * 1.2))
      scratchSet(Math.min(1, speed / 1.4))
      if (Math.random() < 0.12) burst(e.clientX, e.clientY, 2, 0.5)
      lx = x
      ly = y
      lt = now
    }
    const onUp = () => {
      if (!down) return
      down = false
      scratchStop()
    }

    cv.addEventListener('pointerdown', onDown)
    cv.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerup', onUp)
    cv.addEventListener('pointercancel', onUp)
    return () => {
      onUp()
      cv.removeEventListener('pointerdown', onDown)
      cv.removeEventListener('pointermove', onMove)
      cv.removeEventListener('pointerup', onUp)
      cv.removeEventListener('pointercancel', onUp)
    }
  }, [enabled, onStroke])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ touchAction: enabled ? 'none' : 'auto', pointerEvents: enabled ? 'auto' : 'none' }}
    />
  )
}
