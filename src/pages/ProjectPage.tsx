import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) {
    return (
      <div className="py-24">
        <h1 className="text-4xl font-bold">Project not found</h1>
        <Link to="/" className="text-accent">← Back home</Link>
      </div>
    )
  }
  return (
    <article className="flex flex-col gap-6 py-24">
      <p className="text-xs uppercase tracking-widest text-muted">{project.tags.join(' · ')}</p>
      <h1 className="text-6xl font-bold tracking-tight">{project.name}</h1>
      <p className="max-w-2xl text-lg text-muted">{project.tagline}</p>
      <div className="flex gap-4">
        <a href={project.url} className="rounded bg-accent px-5 py-3 font-bold text-bg">Open {new URL(project.url).host}</a>
        {project.repo && <a href={project.repo} className="rounded border border-white/20 px-5 py-3">Source</a>}
      </div>
      {/* TODO: long-form write-up, screenshots, tech stack */}
    </article>
  )
}
