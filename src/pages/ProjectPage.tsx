import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) {
    return (
      <div className="mx-auto max-w-6xl px-6 pt-36 pb-24">
        <h1 className="text-4xl font-bold">Project not found</h1>
        <Link to="/" className="text-chalk-yellow">← Back home</Link>
      </div>
    )
  }
  return (
    <article className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pt-36 pb-24">
      <p className="text-xs uppercase tracking-widest text-dust">{project.tags.join(' · ')}</p>
      <h1 className="font-display text-6xl font-semibold tracking-tight">{project.name}</h1>
      <p className="max-w-2xl text-lg text-dust">{project.tagline}</p>
      <div className="flex gap-4">
        <a href={project.url} className="rounded bg-chalk px-5 py-3 font-bold text-slate">Open {new URL(project.url).host}</a>
        {project.repo && <a href={project.repo} className="rounded border border-white/20 px-5 py-3">Source</a>}
      </div>
      {/* TODO: long-form write-up, screenshots, tech stack */}
    </article>
  )
}
