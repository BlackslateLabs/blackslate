import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { scratchSet, scratchStart, scratchStop, tap, unlock, whoosh } from '../lib/chalkAudio'
import { burst } from '../lib/dust'
import { introPlayed, setIntroPhase, useIntroPhase } from '../lib/intro'
import { lockScroll, scrollToHash } from '../lib/scroll'
import { DrawBoard, type DrawBoardHandle } from './DrawBoard'
import { LOGO_STROKES } from '../data/logo'

gsap.registerPlugin(DrawSVGPlugin)

const STROKE_TIME = [1.15, 0.32, 0.55]
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function Hero() {
  const phase = useIntroPhase()
  const [gate, setGate] = useState(() => !introPlayed())
  const [fine] = useState(() => matchMedia('(pointer: fine)').matches)
  const [drawMode, setDrawMode] = useState(fine)
  const [drawn, setDrawn] = useState(false)

  const svgRef = useRef<SVGSVGElement>(null)
  const pathRefs = useRef<(SVGPathElement | null)[]>([])
  const wordRef = useRef<HTMLSpanElement>(null)
  const labsRef = useRef<HTMLSpanElement>(null)
  const extrasRef = useRef<HTMLDivElement>(null)
  const gateRef = useRef<HTMLDivElement>(null)
  const eraserRef = useRef<HTMLDivElement>(null)
  const boardRef = useRef<DrawBoardHandle>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  // Every page load starts behind the gate; client navigation home does not.
  useLayoutEffect(() => {
    if (introPlayed()) return
    setIntroPhase('gate')
    lockScroll(true)
    gsap.set(pathRefs.current, { drawSVG: '0%' })
    gsap.set(wordRef.current, { clipPath: 'inset(-20% 100% -20% 0)' })
    gsap.set([labsRef.current, extrasRef.current], { autoAlpha: 0 })
  }, [])

  useEffect(() => () => void tlRef.current?.kill(), [])

  const finish = useCallback(() => {
    tlRef.current?.kill()
    scratchStop()
    gsap.set(pathRefs.current, { drawSVG: '100%' })
    gsap.set(wordRef.current, { clipPath: 'none' })
    gsap.set([labsRef.current, extrasRef.current], { autoAlpha: 1, y: 0, rotate: 0 })
    setGate(false)
    setIntroPhase('done')
    lockScroll(false)
  }, [])

  const tipOnScreen = (p: SVGPathElement, at: number) => {
    const m = svgRef.current?.getScreenCTM()
    const pt = p.getPointAtLength(p.getTotalLength() * at)
    return m ? new DOMPoint(pt.x, pt.y).matrixTransform(m) : null
  }

  const begin = () => {
    unlock()
    if (reducedMotion()) {
      tap()
      finish()
      return
    }
    setIntroPhase('drawing')
    const paths = pathRefs.current.filter((p): p is SVGPathElement => !!p)
    const tl = gsap.timeline({ onComplete: finish })
    tlRef.current = tl

    // 1. The eraser wipes the gate away.
    tl.call(() => whoosh(0.6))
    tl.fromTo(eraserRef.current, { xPercent: -120, left: '0%' }, { left: '100%', xPercent: 20, duration: 0.6, ease: 'power2.inOut' }, '<')
    tl.fromTo(gateRef.current, { clipPath: 'inset(0 0 0 0%)' }, { clipPath: 'inset(0 0 0 100%)', duration: 0.6, ease: 'power2.inOut' }, '<')
    tl.call(() => setGate(false))

    // 2. The logo, stroke by stroke, with the scratch following the chalk.
    paths.forEach((p, i) => {
      tl.to(
        p,
        {
          drawSVG: '100%',
          duration: STROKE_TIME[i],
          ease: i === 0 ? 'power1.inOut' : 'power2.out',
          onStart: () => {
            tap(0.7)
            scratchStart()
          },
          onUpdate() {
            const prog = this.progress()
            scratchSet(0.45 + 0.55 * Math.sin(prog * Math.PI))
            const tip = tipOnScreen(p, prog)
            if (tip && Math.random() < 0.6) burst(tip.x, tip.y, 1, 0.4)
          },
          onComplete: () => {
            scratchStop()
            const end = tipOnScreen(p, 1)
            if (end) burst(end.x, end.y, 12, 1)
          },
        },
        i === 0 ? '+=0.15' : '+=0.12',
      )
    })

    // 3. The wordmark is written left to right.
    tl.to(
      wordRef.current,
      {
        clipPath: 'inset(-20% 0% -20% 0)',
        duration: 0.95,
        ease: 'none',
        onStart: scratchStart,
        onUpdate: () => scratchSet(0.4 + Math.random() * 0.45),
        onComplete: scratchStop,
      },
      '+=0.15',
    )
    tl.fromTo(labsRef.current, { autoAlpha: 0, y: 10, rotate: -8 }, { autoAlpha: 1, y: 0, rotate: -4, duration: 0.35, ease: 'back.out(3)', onStart: () => tap(0.8) }, '+=0.05')
    tl.to(extrasRef.current, { autoAlpha: 1, duration: 0.6 }, '+=0.2')
  }

  const onStroke = useCallback(() => setDrawn(true), [])
  const live = phase === 'done'

  return (
    <section className="board relative h-[100svh] overflow-hidden" aria-label="Blackslate Labs">
      <DrawBoard ref={boardRef} enabled={live && drawMode} onStroke={onStroke} />

      <div className="pointer-events-none relative flex h-full flex-col items-center justify-center gap-6 px-6">
        <svg ref={svgRef} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="chalk w-36 text-chalk md:w-52" role="img" aria-label="Blackslate logo">
          {LOGO_STROKES.map((s, i) => (
            <path key={s.d} ref={(el) => void (pathRefs.current[i] = el)} d={s.d} strokeWidth={s.width} />
          ))}
        </svg>
        <h1 className="chalk relative font-display text-6xl font-semibold tracking-tight md:text-8xl">
          <span ref={wordRef} className="inline-block pb-2">blackslate</span>
          <span ref={labsRef} className="absolute -right-4 -bottom-6 inline-block font-hand text-3xl font-bold text-chalk-pink md:-right-10 md:text-5xl">
            labs
          </span>
        </h1>
      </div>

      <div ref={extrasRef} className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-10">
        <div className="pointer-events-auto flex items-center gap-2">
          {!fine && (
            <button
              type="button"
              onClick={() => setDrawMode((d) => !d)}
              aria-pressed={drawMode}
              className={`min-h-11 rounded-full px-4 font-hand text-2xl ${drawMode ? 'bg-chalk text-slate' : 'border border-dust/40 text-dust'}`}
            >
              {drawMode ? 'done drawing' : 'draw'}
            </button>
          )}
          {drawn ? (
            <button type="button" onClick={() => boardRef.current?.erase()} className="min-h-11 rounded-full border border-dust/40 px-4 font-hand text-2xl text-dust hover:text-chalk">
              wipe it
            </button>
          ) : (
            fine && <p className="chalk font-hand text-2xl text-dust md:text-3xl">go on, draw something</p>
          )}
        </div>
        <button type="button" onClick={() => scrollToHash('#work')} className="chalk pointer-events-auto flex min-h-11 flex-col items-center font-hand text-2xl text-dust hover:text-chalk">
          the work
          <svg width="18" height="28" viewBox="0 0 18 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M9 2 C8 10 10 17 9 25 M3 19 C6 21 7 23 9 26 C11 23 13 21 15 19" />
          </svg>
        </button>
      </div>

      {gate && (
        <div ref={gateRef} className="board fixed inset-0 z-50 flex flex-col items-center justify-center gap-4">
          <button type="button" onClick={begin} className="chalk animate-chalk-pulse min-h-11 px-6 font-hand text-5xl text-chalk md:text-6xl">
            {fine ? 'click to begin' : 'tap to begin'}
          </button>
          <p className="flex items-center gap-2 text-sm text-dust">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
              <path d="M16 9a4 4 0 0 1 0 6" />
            </svg>
            sound on
          </p>
          <button
            type="button"
            onClick={() => {
              unlock()
              finish()
            }}
            className="absolute right-4 bottom-4 min-h-11 px-4 text-sm text-dust underline underline-offset-4 hover:text-chalk"
          >
            skip intro
          </button>
        </div>
      )}
      {gate && (
        <div ref={eraserRef} aria-hidden="true" className="pointer-events-none fixed top-1/2 z-[51] -translate-y-1/2" style={{ left: '-30%' }}>
          {/* Smeared chalk the eraser leaves in its wake. */}
          <div className="absolute top-1/2 right-[60%] h-56 w-[60vw] -translate-y-1/2 bg-gradient-to-r from-transparent to-chalk/10 blur-xl" />
          <div className="relative flex h-48 w-28 -rotate-6 flex-row overflow-hidden rounded-lg shadow-[0_20px_40px_rgb(0_0_0/0.45)]">
            <div className="w-2/5 bg-gradient-to-b from-[#A06B40] to-[#7A4E2C]" />
            <div className="flex-1 bg-[repeating-linear-gradient(90deg,#4A4F56_0_2px,#3E4249_2px_5px)]" />
            <div className="w-1.5 bg-chalk/40" />
          </div>
        </div>
      )}
    </section>
  )
}
