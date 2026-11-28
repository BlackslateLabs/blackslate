import { Link } from 'react-router'
import type { Project } from '../data/projects'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-4">
      <div className="aspect-video rounded bg-white/5" aria-hidden />
      <p className="text-xs uppercase tracking-widest text-muted">{project.tags.join(' · ')}</p>
      <h3 className="text-3xl font-bold">
        <Link to={`/projects/${project.slug}`} className="hover:underline">{project.name}</Link>
      </h3>
      <p className="text-muted">{project.tagline}</p>
      <a href={project.url} className="font-bold text-accent hover:underline">
        {new URL(project.url).host} →
      </a>
    </article>
  )
}
