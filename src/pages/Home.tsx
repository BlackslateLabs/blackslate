import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'

export function Home() {
  return (
    <>
      <header className="flex flex-col gap-6 py-24">
        <h1 className="max-w-4xl text-6xl font-bold tracking-tight md:text-8xl">Games for the open web.</h1>
        <p className="max-w-xl text-lg text-muted">
          An indie lab shipping browser-native games and the infrastructure behind them.
        </p>
      </header>
      <section id="projects" className="grid gap-12 py-12 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </section>
    </>
  )
}
