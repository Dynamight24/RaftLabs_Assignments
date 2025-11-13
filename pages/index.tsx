// pages/index.tsx
import { useEffect, useState } from "react";
import Head from "next/head";
import {
  fetchPopular,
  fetchTopRated,
  fetchUpcoming,
  fetchNowPlaying,
} from "../utils/tmdb";
import MovieRow from "../components/MovieRow";
import HeroSlider from "../components/HeroSlider";

export default function HomePage() {
  const [popular, setPopular] = useState<any[]>([]);
  const [topRated, setTopRated] = useState<any[]>([]);
  const [upcoming, setUpcoming] = useState<any[]>([]);
  const [nowPlaying, setNowPlaying] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [p, t, u, n] = await Promise.all([
          fetchPopular(),
          fetchTopRated(),
          fetchUpcoming(),
          fetchNowPlaying(),
        ]);

        setPopular(p.results || []);
        setTopRated(t.results || []);
        setUpcoming(u.results || []);
        setNowPlaying(n.results || []);
      } catch (err) {
        console.error("load error:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <div className="p-10">Loading...</div>;

  return (
    <>
      <Head>
        <title>Movie Studio</title>
      </Head>

      <main className="px-6 py-8">
        {/* HERO SLIDER: use top 5 popular movies */}
        <HeroSlider movies={popular.slice(0, 5)} interval={6000} />

        {/* Movie Sections */}
        <MovieRow title="Trending" movies={popular} />
        <MovieRow title="Top Rated" movies={topRated} />
        <MovieRow title="Upcoming" movies={upcoming} />
        {/* <MovieRow title="Now Playing" movies={nowPlaying} /> */}
      </main>
    </>
  );
}
