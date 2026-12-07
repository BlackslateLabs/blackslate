import { gsap } from 'gsap'
import { useCallback, useRef } from 'react'
import type { Project } from '../../data/projects'
import { tap } from '../../lib/chalkAudio'
import { ProjectInfo } from './ProjectInfo'
import { dustAt, useScene } from './useScene'

const HAND = { fontFamily: 'Caveat', stroke: 'none' } as const

/**
 * A locked wallet sends three payments through the rules: one goes straight
 * through, one waits for the lender, one is refused. Repaid, the lock opens.
 */
export function PinkyScene({ project, index }: { project: Project; index: number }) {
  const root = useRef<HTMLElement>(null)
  const svg = useRef<SVGSVGElement>(null)

  const build = useCallback((tl: gsap.core.Timeline, q: (s: string) => Element[]) => {
    const draw = (sel: string, dur: number, pos?: gsap.Position, stagger = 0.2) =>
      tl.fromTo(q(sel), { drawSVG: '0%' }, { drawSVG: '100%', duration: dur, stagger }, pos)
    const show = (sel: string, pos?: gsap.Position) => tl.to(q(sel), { autoAlpha: 1, duration: 0.3 }, pos)

    gsap.set(q('.info-item, .info-head'), { autoAlpha: 0, y: 16 })
    gsap.set(q('.label, .shot'), { autoAlpha: 0 })

    // Act 1: the wallet, locked, behind the rules.
    draw('.acct', 0.7, 0)
    show('.label-acct', '-=0.2')
    draw('.lock', 0.6, undefined, 0.15)
    tl.call(() => tap(0.8))
    draw('.gate', 0.6, '-=0.1')
    show('.label-gate', '-=0.2')
    draw('.dest', 0.5, undefined, 0.15)
    show('.label-dest', '-=0.3')
    const sketched = tl.duration()
    tl.to(q('.info-head'), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.15 }, '-=0.4')

    // Act 2: three payments.
    draw('.pay1', 0.7)
    draw('.tick1', 0.3)
    tl.call(() => tap(0.9))
    draw('.pay2', 0.5)
    draw('.glass', 0.4)
    show('.label-glass')
    draw('.pay2b', 0.5, '+=0.3')
    draw('.tick2', 0.3)
    tl.call(() => tap(0.9))
    draw('.pay3', 0.5)
    tl.call(() => {
      tap(1)
      dustAt(svg.current, 298, 330, 18)
    })
    draw('.cross', 0.3, undefined, 0.1)
    show('.label-cross')
    const paid = tl.duration()

    // Act 3: repaid, so the rules come off.
    show('.label-repaid', '+=0.2')
    tl.to(q('.shackle'), { y: -12, rotation: 28, svgOrigin: '148 128', duration: 0.4, ease: 'back.out(2)', onStart: () => tap(0.8) })
    tl.to(q('.gate-g'), { autoAlpha: 0.2, duration: 0.4 }, '<')

    // Act 4: the sketch steps back for the real dashboard.
    const reveal = tl.duration()
    tl.to(q('.sketch'), { autoAlpha: 0.12, duration: 0.5 })
    draw('.frame', 0.8)
    tl.to(q('.shot'), { autoAlpha: 1, duration: 0.5 })
    tl.to(q('.info-item'), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.12 }, '-=0.2')
    tl.to({}, { duration: 0.6 })

    return {
      drawing: [
        [0, sketched],
        [sketched, paid],
        [reveal + 0.5, reveal + 1.3],
      ] as [number, number][],
    }
  }, [])

  useScene(root, build)

  return (
    <section ref={root} id={project.slug} className="relative flex min-h-[100svh] items-center overflow-hidden py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 md:grid-cols-[1.5fr_1fr] md:gap-12">
        <div className="relative aspect-[16/9] w-full">
          <svg ref={svg} viewBox="0 0 800 450" fill="none" stroke="#F2EFE6" strokeLinecap="round" strokeLinejoin="round" className="chalk absolute inset-0 h-full w-full" role="img" aria-label="Chalk sketch: a locked wallet sends three payments through a gate of rules. The supplier is paid, a new vendor waits for the lender and is approved, an unknown address is refused. Once the loan is repaid, the lock opens and the rules come off.">
            <g className="sketch">
              {/* the agent's wallet, locked */}
              <rect className="acct" x="50" y="170" width="170" height="130" rx="10" strokeWidth="3" />
              <text className="label label-acct" x="135" y="243" textAnchor="middle" fill="#B9C2BC" fontSize="28" {...HAND}>
                agent&apos;s wallet
              </text>
              <rect className="lock" x="113" y="128" width="44" height="36" rx="5" strokeWidth="3" />
              <path className="lock shackle" d="M122 128 L122 112 C122 96 148 96 148 112 L148 128" strokeWidth="3" />

              {/* the rules */}
              <g className="gate-g">
                <path className="gate" d="M300 112 L300 362 M310 112 L310 362" strokeWidth="3" />
                <text className="label label-gate" x="305" y="96" textAnchor="middle" fill="#B9C2BC" fontSize="26" {...HAND}>
                  the rules
                </text>
              </g>

              {/* where the money is going */}
              <path className="dest" d="M612 150 L700 150 M612 250 L730 250 M612 352 L680 352" stroke="#3A4A44" strokeWidth="2" />
              <text className="label label-dest" x="614" y="142" fill="#F2EFE6" fontSize="30" {...HAND}>
                supplier
              </text>
              <text className="label label-dest" x="614" y="242" fill="#F2EFE6" fontSize="30" {...HAND}>
                new vendor
              </text>
              <text className="label label-dest" x="614" y="344" fill="#F2EFE6" fontSize="30" {...HAND}>
                0x???
              </text>

              {/* 1: routine, straight through */}
              <path className="pay1" d="M222 200 C320 178 470 146 600 136 M600 136 L588 128 M600 136 L589 145" strokeWidth="2.5" />
              <path className="tick1" d="M712 128 L722 140 L742 110" stroke="#F4D35E" strokeWidth="4" />

              {/* 2: new vendor, held for the lender */}
              <path className="pay2" d="M222 235 L430 235" strokeWidth="2.5" />
              <path className="glass" d="M436 213 L464 213 L436 257 L464 257 Z" stroke="#F4D35E" strokeWidth="2.5" />
              <text className="label label-glass" x="450" y="284" textAnchor="middle" fill="#B9C2BC" fontSize="22" {...HAND}>
                lender decides
              </text>
              <path className="pay2b" d="M468 235 L600 236 M600 236 L588 228 M600 236 L588 244" strokeWidth="2.5" />
              <path className="tick2" d="M742 228 L752 240 L772 210" stroke="#F4D35E" strokeWidth="4" />

              {/* 3: unknown recipient, refused at the rules */}
              <path className="pay3" d="M222 268 C250 296 272 318 292 328" strokeWidth="2.5" />
              <path className="cross" d="M286 316 L312 342 M312 316 L286 342" stroke="#F29E9E" strokeWidth="4" />
              <text className="label label-cross" x="305" y="392" textAnchor="middle" fill="#F29E9E" fontSize="26" {...HAND}>
                refused
              </text>

              <text className="label label-repaid" x="135" y="340" textAnchor="middle" fill="#F4D35E" fontSize="30" fontWeight="700" {...HAND}>
                repaid!
              </text>
            </g>
            <rect className="frame" x="160" y="40" width="480" height="270" rx="10" strokeWidth="3" />
          </svg>
          {/* Inside the frame: (163,43) to (637,307) of 800x450. */}
          <img
            src="/projects/pinky/live-sandbox.webp"
            alt="Pinky Swear's Try to break it page: a payment to an unknown address, refused by the live contracts"
            width={1600}
            height={900}
            loading="lazy"
            className="shot absolute rounded-md object-cover object-top"
            style={{ left: '20.375%', top: '9.56%', width: '59.25%', height: '58.67%' }}
          />
        </div>
        <ProjectInfo project={project} index={index} />
      </div>
    </section>
  )
}
