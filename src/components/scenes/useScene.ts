import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, type RefObject } from 'react'
import { scratchSet, scratchStart, scratchStop } from '../../lib/chalkAudio'
import { burst } from '../../lib/dust'

gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger)

type Build = (tl: gsap.core.Timeline, q: (sel: string) => Element[]) => {
  /** Timeline time ranges (seconds) in which scrolling "draws" and should scratch. */
  drawing: [number, number][]
}

/**
 * A pinned section whose timeline is scrubbed by scroll. While the playhead is
 * inside a drawing range, scroll speed drives the chalk scratch.
 */
export function useScene(root: RefObject<HTMLElement | null>, build: Build, length = '+=220%') {
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power1.inOut' } })
      const { drawing } = build(tl, (sel) => gsap.utils.toArray<Element>(sel, el))

      if (reduce) {
        tl.progress(1)
        return
      }

      let stopTimer = 0
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: length,
        pin: true,
        scrub: 0.6,
        animation: tl,
        onUpdate(self) {
          const t = tl.time()
          if (!drawing.some(([a, b]) => t >= a && t <= b)) return
          scratchStart()
          scratchSet(Math.min(1, Math.abs(self.getVelocity()) / 2200))
          window.clearTimeout(stopTimer)
          stopTimer = window.setTimeout(scratchStop, 140)
        },
      })
    }, el)

    return () => ctx.revert()
  }, [root, build, length])
}

/** Shed dust at a point given in an SVG's own coordinates. */
export function dustAt(svg: SVGSVGElement | null, x: number, y: number, count = 16) {
  const m = svg?.getScreenCTM()
  if (!m) return
  const p = new DOMPoint(x, y).matrixTransform(m)
  burst(p.x, p.y, count, 1.4)
}
