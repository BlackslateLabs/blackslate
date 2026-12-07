import { Hero } from '../components/Hero'
import { CgsScene } from '../components/scenes/CgsScene'
import { LdgbScene } from '../components/scenes/LdgbScene'
import { PinkyScene } from '../components/scenes/PinkyScene'
import { projects } from '../data/projects'

const SCENES = { ldgb: LdgbScene, cgs: CgsScene, pinky: PinkyScene } as const

export function Home() {
  return (
    <>
      <Hero />
      <div id="work">
        {projects.map((p, i) => {
          const Scene = SCENES[p.slug as keyof typeof SCENES]
          return Scene ? <Scene key={p.slug} project={p} index={i} /> : null
        })}
      </div>
    </>
  )
}
