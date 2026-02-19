import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-xl bg-white/5 p-8 text-center ring-1 ring-white/10">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/60">404</p>
        <h1 className="mt-2 text-3xl font-extrabold">Page not found</h1>
        <p className="mt-3 text-sm text-white/70">
          The page you’re looking for doesn’t exist, or you may not have access.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-md bg-[#E50914] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#f6121d]"
        >
          Go to Home
        </Link>
      </div>
    </div>
  )
}

