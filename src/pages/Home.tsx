import { Hero } from '../components/Hero'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'

export function Home() {
  return (
    <>
      <Hero />
      <section id="work" className="mx-auto grid max-w-6xl gap-16 px-6 py-32 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </section>
    </>
  )
}
