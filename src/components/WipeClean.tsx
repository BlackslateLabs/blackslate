import { gsap } from 'gsap'
import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { unlock, whoosh } from '../lib/chalkAudio'
import { burst } from '../lib/dust'
import { requestReplay } from '../lib/intro'
import { scrollToTop } from '../lib/scroll'
import { Eraser } from './Eraser'

/** Footer easter egg: a felt eraser clears the whole screen and the intro plays again. */
export function WipeClean() {
  const [sweeping, setSweeping] = useState(false)
  const cover = useRef<HTMLDivElement>(null)
  const eraser = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const go = () => {
    if (sweeping) return
    unlock()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (pathname !== '/') navigate('/')
      scrollToTop(true)
      requestReplay()
      return
    }
    setSweeping(true)
    // Wait a frame so the overlay exists before animating it.
    requestAnimationFrame(() => {
      whoosh(0.8)
      const tl = gsap.timeline({
        onComplete: () => {
          if (pathname !== '/') navigate('/')
          scrollToTop(true)
          requestReplay()
          gsap.to(cover.current, { autoAlpha: 0, duration: 0.25, delay: 0.1, onComplete: () => setSweeping(false) })
        },
      })
      tl.fromTo(cover.current, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power2.inOut' })
      tl.fromTo(eraser.current, { left: '0%', xPercent: -100 }, { left: '100%', xPercent: 0, duration: 0.8, ease: 'power2.inOut', onUpdate() {
        const r = eraser.current?.getBoundingClientRect()
        if (r && Math.random() < 0.5) burst(r.left, r.top + Math.random() * r.height, 3, 1)
      } }, 0)
    })
  }

  return (
    <>
      <button type="button" onClick={go} className="min-h-11 font-hand text-xl text-dust hover:text-chalk">
        wipe clean, start again.
      </button>
      {sweeping && (
        <>
          <div ref={cover} aria-hidden="true" className="board fixed inset-0 z-[52]" style={{ clipPath: 'inset(0 100% 0 0)' }} />
          <div ref={eraser} aria-hidden="true" className="pointer-events-none fixed top-1/2 z-[53] -translate-y-1/2" style={{ left: '-30%' }}>
            <Eraser />
          </div>
        </>
      )}
    </>
  )
}
