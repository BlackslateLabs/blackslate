import { useRef } from 'react'
import { Link, useParams } from 'react-router'
import { DemoVideo } from '../components/DemoVideo'
import { Gallery } from '../components/Gallery'
import { projects } from '../data/projects'
import { useReveal } from '../lib/useReveal'

export function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const root = useRef<HTMLElement>(null)
  useReveal(root, [slug])

  if (!project) {
    return (
      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pt-40 pb-24">
        <h1 className="chalk font-hand text-6xl">nothing on this board</h1>
        <Link to="/" className="font-semibold underline underline-offset-4">
          ← back to the work
        </Link>
      </section>
    )
  }

  return (
    <article ref={root} key={project.slug} className="mx-auto flex max-w-6xl flex-col gap-20 px-6 pt-36 pb-24">
      <header className="flex flex-col gap-5">
        <Link to="/#work" className="font-hand text-2xl text-dust hover:text-chalk">
          ← all the work
        </Link>
        <p className="font-hand text-2xl text-chalk-yellow">
          {String(index + 1).padStart(2, '0')}
          {project.event && <span className="text-dust"> · built for {project.event}</span>}
        </p>
        {project.slug === 'ldgb' ? (
          <h1>
            <img src="/projects/ldgb/logo.webp" alt={project.name} width={1100} height={794} className="w-72 md:w-96" />
          </h1>
        ) : (
          <h1 data-write className="chalk font-display text-5xl font-semibold tracking-tight md:text-7xl">
            {project.name}
          </h1>
        )}
        <p className="max-w-2xl text-lg text-dust md:text-xl">{project.tagline}</p>
        <div className="flex flex-wrap gap-3">
          {project.links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`flex min-h-11 items-center rounded-full px-5 font-semibold ${i === 0 ? 'bg-chalk text-slate hover:bg-chalk-yellow' : 'border border-dust/40 hover:border-chalk'}`}
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      </header>

      {project.demo && (
        <section data-reveal aria-label="Demo video">
          <DemoVideo id={project.demo} title={`${project.name} demo`} />
        </section>
      )}

      <section className="flex flex-col gap-10" aria-labelledby="how">
        <h2 id="how" data-write className="chalk inline-block self-start font-hand text-4xl text-chalk-pink">
          how it works
        </h2>
        <ol className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {project.highlights.map((h, i) => (
            <li key={h.title} data-reveal className="flex gap-5">
              <span className="chalk font-hand text-5xl leading-none text-chalk-yellow">{i + 1}</span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl font-semibold">{h.title}</h3>
                <svg viewBox="0 0 200 8" className="chalk h-2 w-32" fill="none" stroke="#F2EFE6" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path data-draw d="M2 5 C50 2 120 7 198 3" />
                </svg>
                <p className="text-dust">{h.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {project.gallery && (
        <section className="flex flex-col gap-10" aria-labelledby="shots">
          <h2 id="shots" data-write className="chalk inline-block self-start font-hand text-4xl text-chalk-pink">
            pinned to the board
          </h2>
          <Gallery shots={project.gallery} />
        </section>
      )}

      <section className="flex flex-col gap-6" aria-labelledby="stack">
        <h2 id="stack" data-write className="chalk inline-block self-start font-hand text-4xl text-chalk-pink">
          on the board
        </h2>
        <ul className="flex flex-wrap gap-3">
          {project.stack.map((s) => (
            <li key={s} data-reveal className="chalk rounded-full border-2 border-chalk/70 px-4 py-1.5 font-hand text-2xl">
              {s}
            </li>
          ))}
        </ul>
      </section>

      {next && next.slug !== project.slug && (
        <Link to={`/projects/${next.slug}`} data-reveal className="group flex flex-col gap-2 border-t border-slate-line pt-10">
          <span className="font-hand text-2xl text-dust">next on the board</span>
          <span className="font-display text-4xl font-semibold group-hover:text-chalk-yellow md:text-6xl">{next.name} →</span>
        </Link>
      )}
    </article>
  )
}
