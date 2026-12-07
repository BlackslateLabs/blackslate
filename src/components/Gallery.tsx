import { useRef, useState } from 'react'
import type { Shot } from '../data/projects'
import { tap, unlock } from '../lib/chalkAudio'

const TILT = [-1.4, 1.1, -0.6, 1.5, -1, 0.7]

/** Screenshots pinned to the board. Click one to see it full size. */
export function Gallery({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<Shot | null>(null)

  const show = (s: Shot) => {
    unlock()
    tap(0.6)
    setOpen(s)
    dialog.current?.showModal()
  }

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

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[92svh] max-w-[min(1200px,94vw)] bg-transparent p-0 backdrop:bg-slate/90"
      >
        {open && (
          <figure className="flex flex-col gap-3">
            <img src={open.src} alt={open.alt} width={open.w} height={open.h} className="max-h-[80svh] w-auto rounded-sm object-contain" />
            <figcaption className="flex items-center justify-between gap-4 font-hand text-2xl text-chalk">
              {open.alt}
              <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 shrink-0 rounded-full border border-dust/40 px-4 font-sans text-sm font-semibold hover:border-chalk">
                Close
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
