'use client'

export default function MovieCard({ movie, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white/10 rounded-xl p-3 shadow-lg hover:scale-105 hover:bg-white/20 transition-all duration-300 backdrop-blur-lg"
    >
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : '/no-image.png'}
        alt={movie.Title}
        className="w-full h-80 object-cover rounded-lg shadow-md"
      />
      <h2 className="text-lg font-bold mt-2 text-center">{movie.Title}</h2>
      <p className="text-center text-gray-300 text-sm">{movie.Year}</p>
      <p className="text-center text-sm italic text-blue-300">{movie.Type?.toUpperCase()}</p>
    </div>
  )
}
