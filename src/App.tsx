import { ProjectCard } from './components/ProjectCard'
import { projects, team } from './data/projects'

export default function App() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6">
      <nav className="flex items-center justify-between py-6">
        <a href="/" className="text-xl font-bold">blackslate</a>
        <div className="flex gap-6 text-sm">
          <a href="#projects">Projects</a>
          <a href="#team">Team</a>
          <a href="https://github.com/BlackslateLabs">GitHub</a>
        </div>
      </nav>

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

      <section id="team" className="flex flex-wrap gap-8 border-t border-white/10 py-8">
        <span className="text-xs uppercase tracking-widest text-muted">Team</span>
        {team.map((name) => (
          <span key={name} className="font-medium">{name}</span>
        ))}
      </section>

      <footer className="mt-auto py-6 text-xs text-muted">© {new Date().getFullYear()} Blackslate Labs</footer>
    </div>
  )
}
