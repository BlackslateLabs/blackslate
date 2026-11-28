import type { SVGProps } from 'react'
import { LOGO_STROKES } from '../data/logo'


type Props = SVGProps<SVGSVGElement> & { title?: string }

export function Logo({ title = 'Blackslate', ...props }: Props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={title} {...props}>
      {LOGO_STROKES.map((s) => (
        <path key={s.d} d={s.d} strokeWidth={s.width} />
      ))}
    </svg>
  )
}
