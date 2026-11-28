import { useEffect, useRef } from 'react'
import { attach } from '../lib/dust'

export function DustLayer() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => (ref.current ? attach(ref.current) : undefined), [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55] h-full w-full" />
}
