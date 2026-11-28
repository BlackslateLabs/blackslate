import { Link, Outlet } from 'react-router'

const YEAR = new Date().getFullYear()

export function Layout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6">
      <nav className="flex items-center justify-between py-6">
        <Link to="/" className="text-xl font-bold">blackslate</Link>
        <div className="flex gap-6 text-sm">
          <Link to="/#projects">Projects</Link>
          <Link to="/about">About</Link>
          <a href="https://github.com/BlackslateLabs">GitHub</a>
        </div>
      </nav>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="py-6 text-xs text-muted">© {YEAR} Blackslate Labs</footer>
    </div>
  )
}
