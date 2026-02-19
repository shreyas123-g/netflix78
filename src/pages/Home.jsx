import { useEffect, useMemo, useState } from 'react'
import { searchMovies } from '../api/omdb.js'
import Loader from '../components/Loader.jsx'
import MovieCard from '../components/MovieCard.jsx'
import { useDebouncedValue } from '../hooks/useDebouncedValue.js'

function Hero({ onPickSuggestion }) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#E50914]/20 via-white/5 to-white/0 ring-1 ring-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(229,9,20,0.35),transparent_40%)]" />
      <div className="relative px-6 py-10 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Featured</p>
        <h1 className="mt-2 max-w-2xl text-balance text-3xl font-extrabold leading-tight sm:text-4xl">
          Unlimited movies, trailers, and posters. Explore with OMDB.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-white/70">
          Search and open a title to see details like plot, genre and IMDb rating.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {['batman', 'avengers', 'harry potter', 'spider man'].map((q) => (
            <button
              key={q}
              onClick={() => onPickSuggestion(q)}
              className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/90 ring-1 ring-white/10 transition hover:bg-white/15"
              type="button"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [query, setQuery] = useState('batman')
  const debouncedQuery = useDebouncedValue(query, 450)

  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const emptyStateLabel = useMemo(() => {
    const q = (debouncedQuery ?? '').trim()
    if (!q) return 'Start typing to search movies.'
    return 'No movies found.'
  }, [debouncedQuery])

  useEffect(() => {
    let isMounted = true
    const q = (debouncedQuery ?? '').trim()

    async function run() {
      setError('')
      setIsLoading(true)
      try {
        const data = await searchMovies(q)
        if (!isMounted) return

        if (data?.Response === 'False') {
          setMovies([])
          setError(data?.Error ?? '')
          return
        }

        setMovies(Array.isArray(data?.Search) ? data.Search : [])
      } catch (err) {
        if (!isMounted) return
        setMovies([])
        setError(err?.message ?? 'Failed to fetch movies.')
      } finally {
        if (!isMounted) return
        setIsLoading(false)
      }
    }

    run()
    return () => {
      isMounted = false
    }
  }, [debouncedQuery])

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <Hero onPickSuggestion={(q) => setQuery(q)} />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Browse</h2>
          <p className="mt-1 text-sm text-white/70">Search OMDB and open a title.</p>
        </div>

        <div className="w-full sm:max-w-md">
          <label className="text-sm text-white/80">Search</label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. batman"
            className="mt-1 w-full rounded-md bg-black/40 px-3 py-2 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/30 focus:ring-[#E50914]"
          />
          <p className="mt-1 text-xs text-white/50">Debounced search to reduce API calls.</p>
        </div>
      </div>

      {isLoading ? <Loader label="Fetching movies…" /> : null}

      {!isLoading && (error || movies.length === 0) ? (
        <div className="mt-6 rounded-xl bg-white/5 p-6 text-sm text-white/70 ring-1 ring-white/10">
          {error || emptyStateLabel}
        </div>
      ) : null}

      {!isLoading && movies.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((m) => (
            <MovieCard key={m.imdbID} movie={m} />
          ))}
        </div>
      ) : null}
    </div>
  )
}

