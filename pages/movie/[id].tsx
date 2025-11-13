// pages/movie/[id].tsx
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { fetchMovie } from "../../utils/tmdb";
import Head from "next/head";

export default function MovieDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [movie, setMovie] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // wait for next/router to finish populating query (important on first render)
    if (!router.isReady) return;

    // id may be string | string[] | undefined
    if (!id) return;

    // normalize to single string (safe)
    const movieId = Array.isArray(id) ? id[0] : id;
    if (!movieId) return; // guard again if it's empty

    // ensure we pass a string to fetchMovie
    const movieIdStr = String(movieId);

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchMovie(movieIdStr)
      .then((d) => {
        if (cancelled) return;
        setMovie(d);
      })
      .catch((err) => {
        console.error("fetchMovie error:", err);
        if (cancelled) return;
        setError("Failed to load movie. Try refreshing.");
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, router.isReady]);

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-400">{error}</div>;
  if (!movie) return <div className="p-8">Movie not found</div>;

  const img = movie.backdrop_path
    ? `${
        process.env.NEXT_PUBLIC_IMAGE_BASE ||
        "https://image.tmdb.org/t/p/original"
      }${movie.backdrop_path}`
    : "";

  return (
    <>
      <Head>
        <title>{movie.title} - Movie Studio</title>
      </Head>

      <div className="relative">
        {img && (
          <div
            className="h-96 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(6,6,10,0.6), rgba(6,6,10,0.6)), url(${img})`,
            }}
          />
        )}

        <div className="container mx-auto px-6 -mt-20">
          <div className="glass p-8 rounded-lg flex gap-8">
            <img
              src={`${
                process.env.NEXT_PUBLIC_IMAGE_BASE ||
                "https://image.tmdb.org/t/p/w500"
              }${movie.poster_path}`}
              alt={movie.title}
              className="w-80 rounded"
            />
            <div>
              <h1 className="text-3xl font-bold">
                {movie.title}{" "}
                <span className="text-gray-400">
                  ({movie.release_date?.slice(0, 4)})
                </span>
              </h1>

              <div
                className="
    mt-4 max-w-prose
    text-gray-700 dark:text-gray-300
  "
              >
                {movie.overview}
              </div>

              <div className="mt-6 flex gap-3">
                <button className="px-4 py-2 rounded-full bg-primary text-black">
                  Play Trailer
                </button>
                <button className="px-4 py-2 rounded-full glass">
                  Add to list
                </button>
              </div>

              <div className="mt-10">
                <h3 className="text-2xl font-semibold mb-4">Cast</h3>

                <div className="flex gap-6 overflow-x-auto pb-4 cast-scroller">
                  {(movie.credits?.cast || []).slice(0, 5).map((actor: any) => {
                    const profile = actor.profile_path
                      ? `${
                          process.env.NEXT_PUBLIC_IMAGE_BASE ||
                          "https://image.tmdb.org/t/p/w500"
                        }${actor.profile_path}`
                      : "/no-avatar.png"; // fallback image (you can add custom)

                    return (
                      <div
                        key={actor.id}
                        className="flex-none w-32 bg-white/5 rounded-lg p-3 glass hover:scale-[1.05] transition"
                      >
                        <img
                          src={profile}
                          alt={actor.name}
                          className="w-full h-40 object-cover rounded-md mb-3"
                        />

                        <h4
                          className="
  text-xs font-semibold leading-tight truncate
  text-gray-900 dark:text-gray-100
"
                        >
                          {actor.name}
                        </h4>

                        <p
                          className="
  text-[11px] mt-1 truncate
  text-gray-700 dark:text-gray-400
"
                        >
                          as {actor.character}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
