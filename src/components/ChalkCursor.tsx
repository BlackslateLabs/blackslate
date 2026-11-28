import { useEffect, useRef, useState } from 'react'

/** A stick of chalk for mouse users; touch keeps the native behaviour. */
export function ChalkCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [fine] = useState(() => matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    if (!fine) return
    const el = ref.current
    if (!el) return
    document.body.classList.add('chalk-cursor')
    const move = (e: PointerEvent) => {
      el.style.opacity = '1'
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) rotate(${e.buttons ? 28 : 38}deg)`
    }
    const leave = () => (el.style.opacity = '0')
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', move)
    window.addEventListener('pointerup', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      document.body.classList.remove('chalk-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
      window.removeEventListener('pointerup', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [fine])

  if (!fine) return null
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[70] opacity-0" style={{ transformOrigin: '0 0' }}>
      <div className="chalk h-[26px] w-[7px] -translate-x-1/2 rounded-[2px] bg-chalk shadow-[0_0_6px_rgb(242_239_230/0.35)]" />
    </div>
  )
}
