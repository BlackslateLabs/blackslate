import { Link } from 'react-router'

export function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-center gap-6 px-6 pt-36 pb-24">
      <h1 className="chalk font-hand text-6xl md:text-8xl">nothing on this board</h1>
      <Link to="/" className="self-start font-semibold underline underline-offset-4 hover:text-chalk-yellow">
        ← back to the work
      </Link>
    </section>
  )
}
