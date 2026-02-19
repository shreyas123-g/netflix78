import axios from 'axios'

const OMDB_BASE_URL = 'https://www.omdbapi.com/'

const api = axios.create({
  baseURL: OMDB_BASE_URL,
  params: {
    apikey: import.meta.env.VITE_OMDB_API_KEY,
  },
})

export async function searchMovies(query) {
  const q = (query ?? '').trim()
  if (!q) return { Search: [], totalResults: '0', Response: 'True' }

  const { data } = await api.get('/', { params: { s: q } })
  return data
}

export async function getMovieDetails(imdbID) {
  const id = (imdbID ?? '').trim()
  if (!id) throw new Error('Missing imdbID')

  const { data } = await api.get('/', { params: { i: id, plot: 'full' } })
  return data
}

