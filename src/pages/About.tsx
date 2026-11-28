import { team } from '../data/projects'

export function About() {
  return (
    <section className="flex flex-col gap-10 py-24">
      <h1 className="text-6xl font-bold tracking-tight">About</h1>
      <p className="max-w-2xl text-lg text-muted">
        Blackslate Labs builds browser-native games and the infrastructure behind them.
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        {team.map((m) => (
          <div key={m.name} className="flex flex-col gap-2 border-t border-white/10 pt-6">
            <h2 className="text-2xl font-bold">{m.name}</h2>
            {m.role && <p className="text-muted">{m.role}</p>}
            <div className="flex gap-4 text-sm">
              {m.links.map((l) => (
                <a key={l.href} href={l.href} className="text-accent hover:underline">{l.label}</a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
