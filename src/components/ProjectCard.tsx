import { Link } from 'react-router'
import type { Project } from '../data/projects'

// Placeholder card: replaced by the scroll-driven chalk scenes in the next step.
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="flex flex-col gap-4">
      <div className="flex aspect-video items-center justify-center rounded border-2 border-dashed border-slate-line font-hand text-2xl text-dust" aria-hidden>
        scene {String(index + 1).padStart(2, '0')}
      </div>
      <p className="font-hand text-2xl text-chalk-yellow">
        {String(index + 1).padStart(2, '0')} · {project.tags.join(' · ')}
      </p>
      <h2 className="font-display text-4xl font-semibold">
        <Link to={`/projects/${project.slug}`} className="hover:underline">
          {project.name}
        </Link>
      </h2>
      <p className="text-dust">{project.tagline}</p>
      <a href={project.url} className="font-semibold underline underline-offset-4 hover:text-chalk-yellow">
        {new URL(project.url).host} →
      </a>
    </article>
  )
}
