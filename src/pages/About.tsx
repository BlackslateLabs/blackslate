import { team } from '../data/projects'

export function About() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-36 pb-24">
      <h1 className="font-display text-6xl font-semibold tracking-tight">About</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {team.map((m) => (
          <div key={m.name} className="flex flex-col gap-2 border-t border-white/10 pt-6">
            <h2 className="text-2xl font-bold">{m.name}</h2>
            <div className="flex gap-4 text-sm">
              {m.links.map((l) => (
                <a key={l.href} href={l.href} className="text-chalk-yellow hover:underline">{l.label}</a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
