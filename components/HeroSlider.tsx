// components/HeroSlider.tsx
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Movie = {
  id: number;
  title: string;
  backdrop_path?: string | null;
  poster_path?: string | null;
  overview?: string;
  release_date?: string;
};

export default function HeroSlider({
  movies = [],
  interval = 5000, // ms
}: {
  movies: Movie[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // autoplay
  useEffect(() => {
    if (!movies || movies.length <= 1) return;
    startAuto();
    return stopAuto;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movies, index]);

  const startAuto = () => {
    stopAuto();
    timerRef.current = window.setTimeout(() => {
      setIndex((i) => (i + 1) % movies.length);
    }, interval);
  };

  const stopAuto = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const go = (to: number) => {
    setIndex((i) => {
      const next = typeof to === "number" ? to : i + 1;
      return ((next % movies.length) + movies.length) % movies.length;
    });
  };

  const prev = () => setIndex((i) => (i - 1 + movies.length) % movies.length);
  const next = () => setIndex((i) => (i + 1) % movies.length);

  if (!movies || movies.length === 0) return null;

  const current = movies[index];
  const bg = current.backdrop_path
    ? `${process.env.NEXT_PUBLIC_IMAGE_BASE || "https://image.tmdb.org/t/p/original"}${current.backdrop_path}`
    : `${process.env.NEXT_PUBLIC_IMAGE_BASE || "https://image.tmdb.org/t/p/original"}${current.poster_path}`;

  return (
    <div
      ref={containerRef}
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
      className="relative w-full h-[520px] md:h-[560px] lg:h-[640px] rounded-lg overflow-hidden mb-8"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(6,6,10,0.25) 10%, rgba(6,6,10,0.7) 70%), url(${bg})`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto h-full px-6 flex items-end">
        <div className="bg-gradient-to-r from-black/40 via-black/10 to-transparent p-6 rounded-lg glass backdrop-blur-sm w-full md:w-3/4 lg:w-2/3">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">{current.title}</h1>
          <p className="mt-3 text-sm md:text-base text-gray-300 max-w-3xl line-clamp-3">
            {current.overview || "No description available."}
          </p>

          <div className="mt-6 flex gap-3">
            <Link href={`/movie/${current.id}`} className="px-5 py-3 rounded-full bg-primary text-black font-semibold shadow">
              View Details
            </Link>
            <button
              onClick={() => {
                // simple example: jump to trailer if present (not implemented here)
              }}
              className="px-5 py-3 rounded-full glass"
            >
              Add to list
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
  aria-label="Previous"
  onClick={prev}
  className="absolute left-4 top-1/2 -translate-y-1/2 glass rounded-full p-2 z-30 pointer-events-auto hidden md:inline-flex"
>
  ◀
</button>

<button
  aria-label="Next"
  onClick={next}
  className="absolute right-4 top-1/2 -translate-y-1/2 glass rounded-full p-2 z-30 pointer-events-auto hidden md:inline-flex"
>
  ▶
</button>


      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {movies.map((m, i) => (
          <button
            key={m.id}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === index ? "scale-125 bg-primary" : "bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}
