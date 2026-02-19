import { Link } from 'react-router-dom'

export default function MovieCard({ movie }) {
  const poster =
    movie?.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/300x450/141414/E50914?text=No+Poster'

  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="group relative block overflow-hidden rounded-md bg-white/5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-white/25"
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-black/30">
        <img
          src={poster}
          alt={movie?.Title ?? 'Movie poster'}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3">
        <div className="truncate text-sm font-semibold">{movie?.Title}</div>
        <div className="mt-0.5 text-xs text-white/70">{movie?.Year}</div>
      </div>
    </Link>
  )
}

