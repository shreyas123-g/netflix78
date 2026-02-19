import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMovieDetails } from '../api/omdb.js'
import Loader from '../components/Loader.jsx'

export default function MovieDetails() {
  const { imdbID } = useParams()

  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function run() {
      setIsLoading(true)
      setError('')
      try {
        const res = await getMovieDetails(imdbID)
        if (!isMounted) return

        if (res?.Response === 'False') {
          setData(null)
          setError(res?.Error ?? 'Movie not found.')
          return
        }

        setData(res)
      } catch (err) {
        if (!isMounted) return
        setError(err?.message ?? 'Failed to load details.')
      } finally {
        if (!isMounted) return
        setIsLoading(false)
      }
    }

    run()
    return () => {
      isMounted = false
    }
  }, [imdbID])

  if (isLoading) return <Loader label="Loading details…" />

  if (error) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="rounded-xl bg-white/5 p-6 text-sm text-white/70 ring-1 ring-white/10">
          <div className="text-white">{error}</div>
          <Link to="/" className="mt-4 inline-block font-semibold text-white hover:underline">
            ← Back to browse
          </Link>
        </div>
      </div>
    )
  }

  const poster =
    data?.Poster && data.Poster !== 'N/A'
      ? data.Poster
      : 'https://via.placeholder.com/300x450/141414/E50914?text=No+Poster'

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <Link to="/" className="text-sm font-semibold text-white/80 hover:text-white">
        ← Back to browse
      </Link>

      <div className="mt-5 grid gap-6 md:grid-cols-[300px_1fr]">
        <div className="overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
          <img src={poster} alt={data?.Title ?? 'Poster'} className="h-full w-full object-cover" />
        </div>

        <div>
          <h1 className="text-balance text-3xl font-extrabold">{data?.Title}</h1>
          <div className="mt-2 flex flex-wrap gap-2 text-xs text-white/70">
            {data?.Year ? <span className="rounded-full bg-white/10 px-3 py-1">{data.Year}</span> : null}
            {data?.Genre ? <span className="rounded-full bg-white/10 px-3 py-1">{data.Genre}</span> : null}
            {data?.Rated ? <span className="rounded-full bg-white/10 px-3 py-1">{data.Rated}</span> : null}
            {data?.Runtime ? <span className="rounded-full bg-white/10 px-3 py-1">{data.Runtime}</span> : null}
            {data?.imdbRating ? (
              <span className="rounded-full bg-[#E50914]/20 px-3 py-1 text-white">
                IMDb {data.imdbRating}
              </span>
            ) : null}
          </div>

          <p className="mt-5 leading-relaxed text-white/80">{data?.Plot}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
              <div className="text-xs font-semibold uppercase tracking-widest text-white/60">Cast</div>
              <div className="mt-2 text-sm text-white/80">{data?.Actors ?? '—'}</div>
            </div>
            <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
              <div className="text-xs font-semibold uppercase tracking-widest text-white/60">Director</div>
              <div className="mt-2 text-sm text-white/80">{data?.Director ?? '—'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

