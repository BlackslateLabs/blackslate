import { gsap } from 'gsap'
import { useCallback, useRef } from 'react'
import type { Project } from '../../data/projects'
import { tap } from '../../lib/chalkAudio'
import { ProjectInfo } from './ProjectInfo'
import { dustAt, useScene } from './useScene'

const HAND = { fontFamily: 'Caveat', stroke: 'none' } as const

/**
 * A pool's payout melts away over time. A beam marks the guaranteed floor;
 * the curve sinks through it, and the exit is paid in cash at the floor.
 */
export function RageQuitScene({ project, index }: { project: Project; index: number }) {
  const root = useRef<HTMLElement>(null)
  const svg = useRef<SVGSVGElement>(null)

  const build = useCallback((tl: gsap.core.Timeline, q: (s: string) => Element[]) => {
    const draw = (sel: string, dur: number, pos?: gsap.Position, stagger = 0.2) =>
      tl.fromTo(q(sel), { drawSVG: '0%' }, { drawSVG: '100%', duration: dur, stagger }, pos)
    const show = (sel: string, pos?: gsap.Position) => tl.to(q(sel), { autoAlpha: 1, duration: 0.3 }, pos)

    gsap.set(q('.info-item, .info-head'), { autoAlpha: 0, y: 16 })
    gsap.set(q('.label, .shot, .spot'), { autoAlpha: 0 })

    // Act 1: the floor.
    draw('.beam', 0.8, 0)
    draw('.bolt', 0.4, undefined, 0.1)
    tl.call(() => tap(0.8))
    show('.label-floor', '-=0.2')
    tl.to(q('.info-head'), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.15 }, '-=0.4')
    const floor = tl.duration()

    // Act 2: the payout melts through it.
    draw('.melt', 1.6)
    show('.label-melt', '-=1')
    tl.call(() => {
      tap(1)
      dustAt(svg.current, 352, 170, 18)
    })
    tl.to(q('.spot'), { autoAlpha: 1, duration: 0.2 })
    draw('.pointer', 0.4)
    show('.label-cash')
    const melted = tl.duration()

    // Act 3: the sketch steps back for the real page.
    tl.to(q('.sketch'), { autoAlpha: 0.12, duration: 0.5 }, '+=0.2')
    draw('.frame', 0.8)
    tl.to(q('.shot'), { autoAlpha: 1, duration: 0.5 })
    tl.to(q('.info-item'), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.12 }, '-=0.2')
    tl.to({}, { duration: 0.6 })

    return {
      drawing: [
        [0, floor],
        [floor, melted],
        [melted + 0.7, melted + 1.5],
      ] as [number, number][],
    }
  }, [])

  useScene(root, build)

  return (
    <section ref={root} id={project.slug} className="relative flex min-h-[100svh] items-center overflow-hidden py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 md:grid-cols-[1.5fr_1fr] md:gap-12">
        <div className="relative aspect-[16/9] w-full">
          <svg ref={svg} viewBox="0 0 800 450" fill="none" stroke="#F2EFE6" strokeLinecap="round" strokeLinejoin="round" className="chalk absolute inset-0 h-full w-full" role="img" aria-label="Chalk sketch: a steel beam marks a guaranteed 40 cent floor. The payout from a thinning pool melts down through it, and the exit is paid in cash at the floor.">
            <g className="sketch">
              {/* the beam, bolted */}
              <path className="beam" d="M50 170 L750 170" stroke="#F4D35E" strokeWidth="5" />
              <path className="bolt" d="M90 160 L90 180 M250 160 L250 180 M410 160 L410 180 M570 160 L570 180 M720 160 L720 180" stroke="#F4D35E" strokeWidth="2.5" />
              <text className="label label-floor" x="60" y="146" fill="#F4D35E" fontSize="30" fontWeight="700" {...HAND}>
                the floor: 40¢
              </text>

              {/* the payout melting */}
              <path className="melt" d="M60 110 C250 112 420 180 560 300 C620 350 680 390 740 410" stroke="#F29E9E" strokeWidth="3.5" />
              <text className="label label-melt" x="610" y="318" fill="#F29E9E" fontSize="28" {...HAND}>
                the pool melts
              </text>

              {/* where they cross */}
              <circle className="spot" cx="352" cy="170" r="9" fill="#F4D35E" stroke="#F4D35E" strokeWidth="2" />
              <path className="pointer" d="M200 238 C230 226 300 205 340 184 M340 184 L326 187 M340 184 L337 198" stroke="#F4D35E" strokeWidth="2.5" />
              <text className="label label-cash" x="70" y="258" fill="#F4D35E" fontSize="30" {...HAND}>
                quit here, paid in cash
              </text>
            </g>
            <rect className="frame" x="160" y="40" width="480" height="300" rx="10" strokeWidth="3" />
          </svg>
          {/* Inside the frame: (163,43) to (637,337) of 800x450. */}
          <img
            src="/projects/rage-quit/landing-hero.webp"
            alt="The Rage Quit landing page: a lava vat draining under a steel beam marked 40 cent guaranteed floor"
            width={1440}
            height={900}
            loading="lazy"
            className="shot absolute rounded-md object-cover object-top"
            style={{ left: '20.375%', top: '9.56%', width: '59.25%', height: '65.33%' }}
          />
        </div>
        <ProjectInfo project={project} index={index} />
      </div>
    </section>
  )
}
