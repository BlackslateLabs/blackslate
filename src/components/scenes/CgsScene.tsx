import { gsap } from 'gsap'
import { useCallback, useRef } from 'react'
import type { Project } from '../../data/projects'
import { tap } from '../../lib/chalkAudio'
import { ProjectInfo } from './ProjectInfo'
import { dustAt, useScene } from './useScene'

const BOXES = [220, 355, 490]

/** Labels are paraphrased from the CGS README's "What's built". */
const NOTES = [
  { text: 'an agent buys for you', x: 30, y: 205, anchor: 'start', arrow: 'M150 216 C185 216 200 230 214 248', head: 'M214 248 L202 244 M214 248 L213 236' },
  { text: 'teams paid in one go', x: 30, y: 425, anchor: 'start', arrow: 'M190 412 C270 412 335 392 360 352', head: 'M360 352 L349 356 M360 352 L362 364' },
  { text: 'try it by the minute', x: 770, y: 205, anchor: 'end', arrow: 'M650 216 C615 216 600 230 586 248', head: 'M586 248 L598 244 M586 248 L587 236' },
  { text: 'plays right in the tab', x: 770, y: 425, anchor: 'end', arrow: 'M612 412 C580 412 556 392 540 352', head: 'M540 352 L539 364 M540 352 L551 357' },
] as const

export function CgsScene({ project, index }: { project: Project; index: number }) {
  const root = useRef<HTMLElement>(null)
  const svg = useRef<SVGSVGElement>(null)

  const build = useCallback((tl: gsap.core.Timeline, q: (s: string) => Element[]) => {
    const draw = (sel: string, dur: number, pos?: gsap.Position, stagger = 0.2) =>
      tl.fromTo(q(sel), { drawSVG: '0%' }, { drawSVG: '100%', duration: dur, stagger }, pos)

    gsap.set(q('.info-item, .info-head'), { autoAlpha: 0, y: 16 })
    gsap.set(q('.note-text'), { autoAlpha: 0 })
    gsap.set(q('.browser-g'), { autoAlpha: 0 })
    gsap.set(q('.shot'), { autoAlpha: 0 })

    // Act 1: the mark, the shelf, the games on it.
    draw('.saturn', 0.9, 0, 0.3)
    tl.call(() => tap(0.8))
    draw('.shelf', 0.7)
    draw('.box', 0.6, '-=0.1', 0.25)
    draw('.art', 0.6, '-=0.3', 0.15)
    const sketched = tl.duration()
    tl.to(q('.info-head'), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.15 }, '-=0.4')

    // Act 2: margin notes, one per idea.
    NOTES.forEach((_, i) => {
      draw(`.arrow${i}`, 0.45)
      tl.to(q(`.text${i}`), { autoAlpha: 1, duration: 0.3 }, '-=0.15')
    })
    const noted = tl.duration()

    // Act 3: the middle game is pulled off the shelf and played in a tab.
    tl.call(() => dustAt(svg.current, 400, 285, 24))
    tl.to(q('.box-g1'), { y: -30, scale: 1.15, transformOrigin: '50% 100%', duration: 0.4, ease: 'back.out(2)' })
    tl.to(q('.sketch'), { autoAlpha: 0.12, duration: 0.5 })
    tl.set(q('.browser-g'), { autoAlpha: 1 })
    const browser = tl.duration()
    draw('.browser', 0.9, undefined, 0.15)
    tl.fromTo(q('.ball'), { x: 0, y: 0, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 })
    tl.to(q('.ball'), { x: 300, duration: 1.6, ease: 'none' })
    tl.to(q('.ball'), { keyframes: { y: [0, 148, 0, 148, 0, 148, 0], easeEach: 'sine.inOut' }, duration: 1.6, ease: 'none' }, '<')
    tl.call(() => tap(0.6), [], '<0.4')
    tl.call(() => tap(0.6), [], '<0.53')
    tl.call(() => tap(0.6), [], '<0.53')
    // ...and the sketch becomes the real thing: Deadzone running in a CGS tab.
    tl.to(q('.ball'), { autoAlpha: 0, duration: 0.2 })
    tl.to(q('.shot'), { autoAlpha: 1, duration: 0.6 }, '<')
    tl.to(q('.info-item'), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.12 }, '-=0.3')
    tl.to({}, { duration: 0.6 })

    return {
      drawing: [
        [0, sketched],
        [sketched, noted],
        [browser, browser + 0.9],
      ] as [number, number][],
    }
  }, [])

  useScene(root, build)

  return (
    <section ref={root} id={project.slug} className="relative flex min-h-[100svh] items-center overflow-hidden py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 md:grid-cols-[1fr_1.5fr] md:gap-12">
        <div className="relative aspect-[16/9] w-full md:order-2">
          <svg ref={svg} viewBox="0 0 800 450" fill="none" stroke="#F2EFE6" strokeLinecap="round" strokeLinejoin="round" className="chalk absolute inset-0 h-full w-full" role="img" aria-label="Chalk sketch: a ringed planet over a shelf of games, with notes on the agent, team payouts, by-the-minute trials and in-tab play; one game is pulled off the shelf and plays in a browser tab.">
            <g className="sketch">
              <circle className="saturn" cx="400" cy="110" r="38" strokeWidth="3" />
              <ellipse className="saturn" cx="400" cy="118" rx="72" ry="18" transform="rotate(-16 400 118)" strokeWidth="3" />
              <path className="shelf" d="M170 340 C330 338 470 342 630 339 M210 341 L232 364 M590 341 L568 364" strokeWidth="3" />
              {BOXES.map((x, i) => (
                <g key={x} className={`box-g${i}`}>
                  <path className="box" d={`M${x} 340 L${x} 230 L${x + 90} 230 L${x + 90} 340`} strokeWidth="3" />
                  <path className="art" d={`M${x + 15} 252 L${x + 75} 252 M${x + 15} 320 L${x + 35} 290 L${x + 50} 308 L${x + 62} 296 L${x + 75} 320`} strokeWidth="2" />
                </g>
              ))}
              {NOTES.map((n, i) => (
                <g key={n.text}>
                  <path className={`arrow${i}`} d={`${n.arrow} ${n.head}`} stroke="#B9C2BC" strokeWidth="2" />
                  <text className={`note-text text${i}`} x={n.x} y={n.y} textAnchor={n.anchor} fill="#B9C2BC" stroke="none" fontFamily="Caveat" fontSize="30" fontWeight="500">
                    {n.text}
                  </text>
                </g>
              ))}
            </g>
            <g className="browser-g">
              {/* A 16:10 window so the real screenshot fits it exactly. */}
              <rect className="browser" x="200" y="36" width="400" height="290" rx="10" strokeWidth="3" />
              <path className="browser" d="M200 72 L600 72" strokeWidth="2" />
              <circle className="browser" cx="222" cy="54" r="5" strokeWidth="2" />
              <circle className="browser" cx="240" cy="54" r="5" strokeWidth="2" />
              <circle className="browser" cx="258" cy="54" r="5" strokeWidth="2" />
              <path className="browser" d="M280 54 L570 54" stroke="#B9C2BC" strokeWidth="1.5" />
              <path className="browser" d="M230 310 C330 307 450 313 570 310" strokeWidth="2.5" />
              <circle className="ball" cx="245" cy="150" r="11" fill="#F4D35E" stroke="#F4D35E" strokeWidth="2" opacity="0" />
            </g>
          </svg>
          {/* Inside the window's content area: (203,75) to (597,323) of 800x450. */}
          <img
            src="/projects/cgs/play.webp"
            alt="Deadzone running in a Cosmic Game Sanctuary tab on a paid trial, with the meter in the corner"
            width={1600}
            height={1000}
            loading="lazy"
            className="shot absolute rounded-b-md object-cover"
            style={{ left: '25.375%', top: '16.67%', width: '49.25%', height: '55.11%' }}
          />
        </div>
        <div className="md:order-1">
          <ProjectInfo project={project} index={index} />
        </div>
      </div>
    </section>
  )
}
