import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Shot } from '../data/projects'
import { tap, unlock } from '../lib/chalkAudio'
import { lockScroll } from '../lib/scroll'

const TILT = [-1.4, 1.1, -0.6, 1.5, -1, 0.7]

/** Screenshots pinned to the board. Click one to see it full size. */
export function Gallery({ shots }: { shots: Shot[] }) {
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState<Shot | null>(null)

  const show = (s: Shot) => {
    unlock()
    tap(0.6)
    setOpen(s)
  }

  // A plain overlay, not a <dialog>: the top layer would sit above the chalk cursor.
  useEffect(() => {
    if (!open) return
    lockScroll(true)
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open])

  return (
    <>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {shots.map((s, i) => (
          <li key={s.src} data-reveal>
            <figure className="flex flex-col gap-3 transition-transform duration-300 hover:rotate-0" style={{ rotate: `${TILT[i % TILT.length]}deg` }}>
              <button type="button" onClick={() => show(s)} className="relative block overflow-hidden rounded-sm bg-slate-raised p-2 shadow-[0_14px_30px_rgb(0_0_0/0.35)]" aria-label={`View full size: ${s.alt}`}>
                {/* a strip of tape */}
                <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 -rotate-2 bg-chalk/25" />
                <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" className="block h-auto w-full" />
              </button>
              <figcaption className="font-hand text-xl leading-snug text-dust">{s.alt}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={open.alt}
            onClick={(e) => e.target === e.currentTarget && setOpen(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate/95 p-4 backdrop-blur-sm"
          >
            <figure className="flex max-h-full max-w-[min(1200px,94vw)] flex-col gap-3">
              <img src={open.src} alt={open.alt} width={open.w} height={open.h} className="max-h-[80svh] w-auto rounded-sm object-contain" />
              <figcaption className="flex items-center justify-between gap-4 font-hand text-2xl text-chalk">
                {open.alt}
                <button ref={closeBtn} type="button" onClick={() => setOpen(null)} className="min-h-11 shrink-0 rounded-full border border-dust/40 px-4 font-sans text-sm font-semibold hover:border-chalk">
                  Close
                </button>
              </figcaption>
            </figure>
          </div>,
          document.body,
        )}
    </>
  )
}
