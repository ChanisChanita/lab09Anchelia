'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import MovieCard from './movies/MovieCard'
import MovieModal from './movies/MovieModal'

export default function HomePage() {
  // 🎬 MOVIES
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<any[]>([])
  const [selectedMovie, setSelectedMovie] = useState<any>(null)
  const [loadingMovies, setLoadingMovies] = useState(false)
  const [errorMovies, setErrorMovies] = useState('')

  // 🧩 POKÉMON
  const [pokemon, setPokemon] = useState<any>(null)
  const [loadingPokemon, setLoadingPokemon] = useState(false)
  const [errorPokemon, setErrorPokemon] = useState('')

  // 🔥 Llamada OMDb API
  const searchMovies = async () => {
    if (!query) {
      setMovies([])
      setErrorMovies('')
      return
    }

    setLoadingMovies(true)
    setErrorMovies('')
    try {
      const res = await axios.get(
        `https://www.omdbapi.com/?apikey=f1def80d&s=${query}`
      )
      if (res.data.Response === 'True') setMovies(res.data.Search)
      else setErrorMovies('No se encontraron resultados.')
    } catch {
      setErrorMovies('Error al conectar con la API de películas.')
    }
    setLoadingMovies(false)
  }

  // 🔥 Llamada PokéAPI
  const getRandomPokemon = async () => {
    setLoadingPokemon(true)
    setErrorPokemon('')
    try {
      const randomId = Math.floor(Math.random() * 150) + 1
      const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
      setPokemon(res.data)
    } catch {
      setErrorPokemon('Error al conectar con la PokéAPI.')
    }
    setLoadingPokemon(false)
  }

  // 🕒 Búsqueda automática (antirebote)
  useEffect(() => {
    const delay = setTimeout(() => searchMovies(), 800)
    return () => clearTimeout(delay)
  }, [query])

  // 🔹 Render principal
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white p-8">
      <h1 className="text-5xl font-bold text-center mb-10">🌐 Dashboard API - Movies & Pokémon</h1>

      {/* ===================== 🎬 MOVIE SEARCH ===================== */}
      <section className="max-w-5xl mx-auto bg-white/10 p-6 rounded-2xl mb-14 shadow-lg backdrop-blur">
        <h2 className="text-3xl font-bold mb-4 text-center">🎥 Buscador de Películas</h2>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Escribe el nombre de una película o serie..."
          className="w-full p-3 rounded-lg text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {loadingMovies && (
          <p className="text-center mt-6 animate-pulse">Buscando películas...</p>
        )}
        {errorMovies && (
          <p className="text-center mt-6 text-red-400">{errorMovies}</p>
        )}

        {!loadingMovies && movies.length > 0 && (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
            {movies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} onClick={() => setSelectedMovie(m)} />
            ))}
          </div>
        )}

        {selectedMovie && (
          <MovieModal movieId={selectedMovie.imdbID} onClose={() => setSelectedMovie(null)} />
        )}
      </section>

      {/* ===================== 🧩 POKÉMON SECTION ===================== */}
      <section className="max-w-4xl mx-auto bg-white/10 p-6 rounded-2xl shadow-lg backdrop-blur text-center">
        <h2 className="text-3xl font-bold mb-6">🧩 Pokémon Aleatorio</h2>

        <button
          onClick={getRandomPokemon}
          className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-xl hover:bg-yellow-300 transition-all"
        >
          🔄 Obtener Pokémon
        </button>

        {loadingPokemon && <p className="mt-4 animate-pulse">Cargando Pokémon...</p>}
        {errorPokemon && <p className="mt-4 text-red-400">{errorPokemon}</p>}

        {pokemon && (
          <div className="bg-white/20 rounded-2xl p-6 mt-6 inline-block">
            <img
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
              className="w-40 h-40 mx-auto drop-shadow-lg"
            />
            <h3 className="text-2xl font-bold capitalize mt-2">{pokemon.name}</h3>
            <p className="text-sm text-gray-300">
              Tipo: {pokemon.types.map((t: any) => t.type.name).join(', ')}
            </p>
            <p className="text-sm text-gray-300">Altura: {pokemon.height / 10} m</p>
            <p className="text-sm text-gray-300">Peso: {pokemon.weight / 10} kg</p>
          </div>
        )}
      </section>
    </main>
  )
}
