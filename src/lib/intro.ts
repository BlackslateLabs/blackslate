import { useSyncExternalStore } from 'react'

/** gate: waiting for the tap. drawing: logo being drawn. done: site is live. */
export type IntroPhase = 'gate' | 'drawing' | 'done'

let phase: IntroPhase = 'done'
let played = false
const listeners = new Set<() => void>()

export function setIntroPhase(next: IntroPhase) {
  phase = next
  if (next !== 'done') played = true
  listeners.forEach((l) => l())
}

/** True once per page load: client-side navigation back home doesn't replay it. */
export function introPlayed() {
  return played
}

export function useIntroPhase() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => phase,
  )
}
