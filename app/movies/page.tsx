'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import MovieCard from './MovieCard'
import MovieModal from './MovieModal'

export default function MovieSearchPage() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<any[]>([])
  const [selectedMovie, setSelectedMovie] = useState<any>(null)
  const [type, setType] = useState('all')
  const [year, setYear] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // 🔥 LLAMADA REAL A LA API OMDb
  const searchMovies = async () => {
    if (!query) {
      setMovies([])
      setError('')
      return
    }

    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({
        apikey: 'f1def80d', // 👈 tu API key
        s: query.trim(),
        ...(type !== 'all' && { type }),
        ...(year && { y: year })
      })

      const url = `https://www.omdbapi.com/?${params.toString()}`
      console.log('📡 Llamando a:', url) // útil para debug

      const res = await axios.get(url)
      if (res.data.Response === 'True') {
        setMovies(res.data.Search)
      } else {
        setMovies([])
        setError('No se encontraron resultados.')
      }
    } catch (err) {
      console.error(err)
      setError('Error al conectar con la API.')
    } finally {
      setLoading(false)
    }
  }

  // 🕒 Llama automáticamente cada vez que cambian filtros o texto
  useEffect(() => {
    const delay = setTimeout(() => searchMovies(), 700)
    return () => clearTimeout(delay)
  }, [query, type, year])

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-8 text-white">
      <h1 className="text-4xl font-bold text-center mb-6">🔎 Búsqueda Interactiva (CSR)</h1>

      {/* Controles de búsqueda */}
      <div className="max-w-3xl mx-auto mb-10 bg-white/10 p-6 rounded-2xl shadow-xl backdrop-blur">
        <div className="grid md:grid-cols-3 gap-4 items-center">
          {/* Input */}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Escribe el nombre de una película o serie..."
            className="w-full p-3 rounded-lg text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Tipo */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-3 rounded-lg text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">🎬 Todos</option>
            <option value="movie">🎞️ Películas</option>
            <option value="series">📺 Series</option>
            <option value="episode">🎥 Episodios</option>
          </select>

          {/* Año */}
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="Año (ej. 2020)"
            className="w-full p-3 rounded-lg text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Estado de carga */}
      {loading && (
        <div className="text-center text-gray-200 mt-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-400 mx-auto"></div>
          <p className="mt-3">Buscando películas...</p>
        </div>
      )}

      {/* Error o sin resultados */}
      {!loading && error && (
        <p className="text-center text-red-400 font-semibold text-lg">{error}</p>
      )}

      {/* Resultados */}
      {!loading && movies.length > 0 && (
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((m) => (
            <MovieCard key={m.imdbID} movie={m} onClick={() => setSelectedMovie(m)} />
          ))}
        </div>
      )}

      {/* Modal de detalles */}
      {selectedMovie && (
        <MovieModal movieId={selectedMovie.imdbID} onClose={() => setSelectedMovie(null)} />
      )}
    </main>
  )
}
