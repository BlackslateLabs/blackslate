import { useState } from 'react'
import { tap, unlock } from '../lib/chalkAudio'

/** YouTube that costs nothing until clicked: a poster, then the real player. */
export function DemoVideo({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border-2 border-chalk/70 bg-slate-raised">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            unlock()
            tap()
            setPlaying(true)
          }}
          className="group absolute inset-0 flex items-center justify-center"
          aria-label={`Play video: ${title}`}
        >
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} className="absolute inset-0 h-full w-full object-cover opacity-60 transition group-hover:opacity-80" />
          <span className="chalk relative flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-chalk bg-slate/60 transition group-hover:scale-110">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#F2EFE6" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
          <span className="absolute bottom-3 left-4 font-hand text-2xl text-chalk">watch the demo</span>
        </button>
      )}
    </div>
  )
}
