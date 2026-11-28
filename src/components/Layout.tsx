import { useEffect } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { useIntroPhase } from '../lib/intro'
import { scrollToHash, startSmoothScroll } from '../lib/scroll'
import { ChalkCursor } from './ChalkCursor'
import { ChalkFilter } from './ChalkFilter'
import { DustLayer } from './DustLayer'
import { Logo } from './Logo'
import { MuteToggle } from './MuteToggle'
import { WipeClean } from './WipeClean'
import { unlock } from '../lib/chalkAudio'

const YEAR = new Date().getFullYear()

export function Layout() {
  const phase = useIntroPhase()
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()

  useEffect(() => startSmoothScroll(), [])
  // Landing anywhere but home skips the gate, so unlock sound on the first interaction instead.
  useEffect(() => {
    window.addEventListener('pointerdown', unlock, { once: true })
    window.addEventListener('keydown', unlock, { once: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Let the new page mount (and pin its scenes) before measuring.
    const id = requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(hash)))
    return () => cancelAnimationFrame(id)
  }, [pathname, hash])

  const goWork = () => (pathname === '/' ? scrollToHash('#work') : navigate('/#work'))

  return (
    <div className="grain flex min-h-screen flex-col">
      <ChalkFilter />
      <DustLayer />
      <ChalkCursor />

      <nav
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-4 transition-opacity duration-700 md:px-10 ${phase === 'done' ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <Link to="/" className="chalk flex min-h-11 items-center gap-2 font-display text-xl font-semibold">
          <Logo className="h-7 w-7" title="" aria-hidden="true" />
          blackslate
        </Link>
        <div className="flex items-center gap-2 text-sm font-medium md:gap-6">
          <button type="button" onClick={goWork} className="min-h-11 px-2 hover:text-chalk-yellow">
            Work
          </button>
          <Link to="/about" className="flex min-h-11 items-center px-2 hover:text-chalk-yellow">
            About
          </Link>
          <a href="https://github.com/BlackslateLabs" className="hidden min-h-11 items-center px-2 hover:text-chalk-yellow sm:flex">
            GitHub
          </a>
          <MuteToggle />
        </div>
      </nav>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8 text-xs text-dust">
        <span>© {YEAR} Blackslate Labs</span>
        <WipeClean />
      </footer>
    </div>
  )
}
