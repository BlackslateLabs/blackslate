import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, type RefObject } from 'react'
import { scratchSet, scratchStart, scratchStop } from './chalkAudio'

gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger)

/**
 * Scroll reveals inside a container:
 *  [data-reveal]  fades up as it enters
 *  [data-write]   is written on left to right, with chalk scratch
 *  [data-draw]    (svg paths) are drawn on
 */
export function useReveal(root: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const el = root.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.set(el.querySelectorAll('[data-reveal]'), { autoAlpha: 0 })
      ScrollTrigger.batch(el.querySelectorAll('[data-reveal]'), {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => gsap.fromTo(batch, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out' }),
      })

      el.querySelectorAll<HTMLElement>('[data-write]').forEach((w) => {
        gsap.fromTo(
          w,
          { clipPath: 'inset(-20% 100% -20% 0)' },
          {
            clipPath: 'inset(-20% -15% -20% -5%)', // overshoot: Caveat glyphs overhang their box
            duration: Math.min(1.2, 0.25 + (w.textContent?.length ?? 10) * 0.045),
            ease: 'none',
            scrollTrigger: { trigger: w, start: 'top 88%', once: true },
            onStart: scratchStart,
            onUpdate: () => scratchSet(0.35 + Math.random() * 0.4),
            onComplete: scratchStop,
          },
        )
      })

      el.querySelectorAll<SVGElement>('[data-draw]').forEach((p) => {
        gsap.fromTo(p, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.8, ease: 'power1.inOut', scrollTrigger: { trigger: p, start: 'top 90%', once: true } })
      })
    }, el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root, ...deps])
}
