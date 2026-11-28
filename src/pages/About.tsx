import { useRef } from 'react'
import { team } from '../data/projects'
import { useReveal } from '../lib/useReveal'

export function About() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section ref={root} className="mx-auto flex min-h-[80svh] max-w-6xl flex-col gap-16 px-6 pt-40 pb-24">
      <h1 data-write className="chalk inline-block self-start font-hand text-5xl text-chalk-pink md:text-6xl">
        roll call
      </h1>
      <ul className="flex flex-col gap-14">
        {team.map((m) => (
          <li key={m.name} className="flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <span data-write className="chalk inline-block font-display text-5xl font-semibold tracking-tight md:text-8xl">
                {m.name}
              </span>
              {/* "present" */}
              <svg viewBox="0 0 40 32" className="chalk h-8 w-10 shrink-0 md:h-12 md:w-14" fill="none" stroke="#F4D35E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path data-draw d="M4 17 L14 27 L36 4" />
              </svg>
            </div>
            <div data-reveal className="flex gap-6 text-lg">
              {m.links.map((l) => (
                <a key={l.href} href={l.href} className="font-semibold underline decoration-dust/50 underline-offset-4 hover:text-chalk-yellow hover:decoration-chalk-yellow">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <a data-reveal href="https://github.com/BlackslateLabs" className="self-start font-hand text-2xl text-dust hover:text-chalk">
        everything else lives at github.com/BlackslateLabs ↗
      </a>
    </section>
  )
}
