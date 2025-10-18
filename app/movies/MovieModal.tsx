'use client'

import axios from 'axios'
import { useEffect, useState } from 'react'

export default function MovieModal({ movieId, onClose }: any) {
  const [movie, setMovie] = useState<any>(null)

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=f1def80d&i=${movieId}`)
      setMovie(res.data)
    }
    fetchMovie()
  }, [movieId])

  if (!movie) return null

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white text-gray-800 rounded-2xl p-6 max-w-lg w-full relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-600 hover:text-red-600 text-xl"
        >
          ✖
        </button>

        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full h-96 object-cover rounded-lg mb-4"
        />
        <h2 className="text-2xl font-bold">{movie.Title}</h2>
        <p className="text-gray-600 mt-1">{movie.Year} • {movie.Genre}</p>
        <p className="mt-4">{movie.Plot}</p>
        <p className="mt-2 font-semibold">⭐ {movie.imdbRating}/10</p>
      </div>
    </div>
  )
}
