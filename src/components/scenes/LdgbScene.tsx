import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCallback, useEffect, useRef } from 'react'
import type { Project } from '../../data/projects'
import { tap, whoosh } from '../../lib/chalkAudio'
import { ProjectInfo } from './ProjectInfo'
import { dustAt, useScene } from './useScene'

const GATES = [
  { x: 290, reveal: '×3' },
  { x: 410, reveal: '×2' },
  { x: 530, reveal: '+4' },
]
const WAVES = [3, 6, 10, 14]
const GROUND = 396

function Dude({ wave }: { wave: number }) {
  return (
    <g className={`dude w${wave}`} opacity="0">
      <circle cy="-17" r="4.5" />
      <path d="M0 -12 L0 0 M0 0 L-5 9 M0 0 L5 9 M-6 -8 L6 -8" />
    </g>
  )
}

export function LdgbScene({ project, index }: { project: Project; index: number }) {
  const root = useRef<HTMLElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  const build = useCallback((tl: gsap.core.Timeline, q: (s: string) => Element[]) => {
    const draw = (sel: string, dur: number, pos?: gsap.Position) => tl.fromTo(q(sel), { drawSVG: '0%' }, { drawSVG: '100%', duration: dur, stagger: 0.25 }, pos)

    gsap.set(q('.info-item, .info-head'), { autoAlpha: 0, y: 16 })
    gsap.set(q('.reveal'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' })
    gsap.set(q('.qmark'), { autoAlpha: 0 })
    gsap.set(q('.screen'), { autoAlpha: 0 })
    gsap.set(q('.dude'), { scale: 1.7, transformOrigin: '50% 100%' })

    // Act 1: the level is sketched.
    draw('.ground', 0.8, 0)
    draw('.cannon', 0.7, 0.4)
    draw('.gate', 0.6, 0.9)
    draw('.tower', 1, 1.6)
    tl.to(q('.qmark'), { autoAlpha: 1, duration: 0.3, stagger: 0.15 }, 2.3)
    const sketched = tl.duration()
    tl.to(q('.info-head'), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.15 }, '-=0.4')

    // Act 2: fire. Each gate flips and the crowd grows.
    tl.fromTo(q('.w0'), { x: 156, y: 344, autoAlpha: 0 }, { autoAlpha: 1, x: (i) => 205 + i * 12, y: GROUND, duration: 0.6, ease: 'power1.in', stagger: 0.12 })
    GATES.forEach((g, gi) => {
      const crowd = q(`.w${gi}`)
      tl.to(crowd, { x: (i) => g.x + 2 - (i % 7) * 8, duration: 0.7, ease: 'none', stagger: 0.02 })
      tl.to(crowd, { autoAlpha: 0, duration: 0.1 })
      tl.call(() => tap(1))
      tl.to(q(`.q${gi}`), { autoAlpha: 0, duration: 0.15 }, '<')
      tl.to(q(`.r${gi}`), { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(3)' }, '<')
      tl.fromTo(
        q(`.w${gi + 1}`),
        { x: (i) => g.x + 8 + (i % 7) * 6, y: (i) => GROUND - (i % 3) * 3, autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.15, stagger: 0.02 },
        '<',
      )
    })
    const last = q(`.w${GATES.length}`)
    tl.to(last, { x: (i) => 630 - (i % 7) * 8, duration: 0.8, ease: 'none', stagger: 0.02 })
    tl.to(last, { autoAlpha: 0, duration: 0.1 })

    // Act 3: the tower drops.
    tl.call(() => {
      whoosh(0.5)
      dustAt(svg.current, 690, 320, 40)
    })
    tl.to(q('.tower-g'), { x: 3, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' })
    tl.to(q('.tower-g'), { rotation: 24, y: 60, autoAlpha: 0, transformOrigin: '100% 100%', duration: 0.7, ease: 'power2.in' })

    // Act 4: the sketch steps back, the real thing plays.
    const reveal = tl.duration()
    tl.to(q('.sketch'), { autoAlpha: 0.12, duration: 0.5 })
    draw('.frame', 0.8)
    tl.to(q('.screen'), { autoAlpha: 1, duration: 0.5 })
    tl.to(q('.info-item'), { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.12 }, '-=0.2')
    tl.to({}, { duration: 0.6 }) // hold before unpinning

    return { drawing: [[0, sketched] as [number, number], [reveal + 0.5, reveal + 1.3] as [number, number]] }
  }, [])

  useScene(root, build)

  // Only spend decode time on the clip while the section is on screen.
  useEffect(() => {
    const v = video.current
    if (!v || !root.current) return
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? void v.play().catch(() => {}) : v.pause()),
    })
    return () => st.kill()
  }, [])

  return (
    <section ref={root} id={project.slug} className="relative flex min-h-[100svh] items-center overflow-hidden py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 md:grid-cols-[1.5fr_1fr] md:gap-12">
        <div className="relative aspect-[16/9] w-full">
          <svg ref={svg} viewBox="0 0 800 450" fill="none" stroke="#F2EFE6" strokeLinecap="round" strokeLinejoin="round" className="chalk absolute inset-0 h-full w-full" role="img" aria-label="Chalk sketch: a cannon fires little dudes through hidden gates that multiply them, until the tower falls.">
            <g className="sketch">
              <path className="ground" d="M20 405 C220 401 560 408 780 403" strokeWidth="3" />
              <g className="cannon-g" strokeWidth="3">
                <circle className="cannon" cx="92" cy="392" r="16" />
                <path className="cannon" d="M84 380 L150 336 L162 352 L98 396" />
              </g>
              {GATES.map((g, i) => (
                <g key={g.x}>
                  <path className="gate" strokeWidth="3" d={`M${g.x - 28} 405 L${g.x - 28} 300 M${g.x + 28} 405 L${g.x + 28} 300 M${g.x - 34} 300 L${g.x + 34} 300`} />
                  <text className={`qmark q${i}`} x={g.x} y="365" textAnchor="middle" fill="#F2EFE6" stroke="none" fontFamily="Caveat" fontSize="52" fontWeight="700">
                    ?
                  </text>
                  <text className={`reveal r${i}`} x={g.x} y="365" textAnchor="middle" fill="#F4D35E" stroke="none" fontFamily="Caveat" fontSize="44" fontWeight="700">
                    {g.reveal}
                  </text>
                </g>
              ))}
              <g className="tower-g" strokeWidth="3">
                <path className="tower" d="M640 405 L640 240 L656 240 L656 226 L672 226 L672 240 L692 240 L692 226 L708 226 L708 240 L724 240 L724 226 L740 226 L740 405" />
                <path className="tower" d="M676 405 L676 372 C676 352 704 352 704 372 L704 405 M640 300 L740 300 M640 350 L676 350 M704 350 L740 350" strokeWidth="2" />
              </g>
              <g strokeWidth="2" fill="none">
                {WAVES.map((n, w) => Array.from({ length: n }, (_, i) => <Dude key={`${w}-${i}`} wave={w} />))}
              </g>
            </g>
            <rect className="frame" x="262" y="40" width="276" height="352" rx="10" strokeWidth="3" />
          </svg>
          {/* The real game, inside the chalk frame. Frame is 276x352 at (262,40) of 800x450. */}
          <div className="screen absolute overflow-hidden rounded-md" style={{ left: '33.5%', top: '10.2%', width: '33%', height: '75.6%' }}>
            <video ref={video} src="/projects/ldgb/attract.mp4" poster="/projects/ldgb/attract.jpg" muted loop playsInline preload="none" className="h-full w-full object-cover" aria-label="Lil Dudes Go Brr gameplay" />
          </div>
        </div>
        <ProjectInfo
          project={project}
          index={index}
          title={<img src="/projects/ldgb/logo.webp" alt={project.name} width={1100} height={794} className="w-56 md:w-72" />}
        />
      </div>
    </section>
  )
}
