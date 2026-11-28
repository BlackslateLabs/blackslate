import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Project } from '../../data/projects'

/** Text side of a scene. .info-head shows once the sketch is up; .info-item is revealed by the scene timeline. */
export function ProjectInfo({ project, index, title }: { project: Project; index: number; title?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="info-head font-hand text-2xl text-chalk-yellow">{String(index + 1).padStart(2, '0')}</p>
      <h2 className="info-head font-display text-4xl font-semibold md:text-5xl">{title ?? project.name}</h2>
      <p className="info-item max-w-md text-dust md:text-lg">{project.tagline}</p>
      <ul className="info-item flex flex-wrap gap-x-3 gap-y-1 font-hand text-xl text-dust">
        {project.tags.map((t) => (
          <li key={t}>#{t.toLowerCase().replace(/\s+/g, '-')}</li>
        ))}
      </ul>
      <div className="info-item flex flex-wrap gap-3 pt-2">
        <a href={project.url} className="flex min-h-11 items-center rounded-full bg-chalk px-5 font-semibold text-slate hover:bg-chalk-yellow">
          {new URL(project.url).host} ↗
        </a>
        <Link to={`/projects/${project.slug}`} className="flex min-h-11 items-center rounded-full border border-dust/40 px-5 font-medium hover:border-chalk">
          The story
        </Link>
      </div>
    </div>
  )
}
