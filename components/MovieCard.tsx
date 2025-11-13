import Link from 'next/link'
import React from 'react'

export default function MovieCard({ movie }: { movie: any }) {
  const img = movie.poster_path
    ? `${process.env.NEXT_PUBLIC_IMAGE_BASE || 'https://image.tmdb.org/t/p/w185'}${movie.poster_path}`
    : ''

  const year = movie.release_date ? movie.release_date.slice(0, 4) : ''

  return (
    <Link
      href={`/movie/${movie.id}`}
      className="movie-card-vertical inline-block no-underline group"
    >
      <div className="rounded-md overflow-hidden">
        {img ? (
          <img
            src={img}
            alt={movie.title}
            loading="lazy"
            className="h-[330px] w-[200px] object-cover rounded-md
                       transition-transform duration-200 group-hover:scale-[1.02] will-change-transform glass"
          />
        ) : (
          <div className="h-[330px] w-[120px] bg-gray-700 rounded-md" />
        )}
      </div>

      <div className="mt-3 w-[120px]">
        <h3 className="
  text-xs font-semibold leading-tight truncate
  text-gray-900 dark:text-gray-100
">

          {movie.title}
        </h3>
        <p className="
  text-[11px] mt-1
  text-gray-700 dark:text-gray-400
">
{year}</p>
      </div>
    </Link>
  )
}
