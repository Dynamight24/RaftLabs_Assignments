// utils/tmdb.ts
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";

if (!API_KEY) {
  // warn so you can see it in the terminal/browser console
  if (typeof window === "undefined") {
    // server
    // eslint-disable-next-line no-console
    console.warn("[tmdb] NEXT_PUBLIC_TMDB_API_KEY is not set. Requests will fail.");
  } else {
    console.warn("[tmdb] NEXT_PUBLIC_TMDB_API_KEY is not set. Requests will fail.");
  }
}

async function call(path: string) {
  if (!API_KEY) throw new Error("TMDB API key is missing (NEXT_PUBLIC_TMDB_API_KEY)");
  const sep = path.includes("?") ? "&" : "?";
  const url = `${BASE}${path}${sep}api_key=${API_KEY}&language=en-US`;
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`TMDB fetch failed: ${res.status} ${res.statusText} ${text}`);
  }
  return res.json();
}

export async function fetchPopular(page = 1) {
  return call(`/movie/popular&page=${page}`.replace("&", "?"));
}

export async function fetchTopRated(page = 1) {
  return call(`/movie/top_rated?page=${page}`);
}

export async function fetchUpcoming(page = 1) {
  return call(`/movie/upcoming?page=${page}`);
}

export async function fetchNowPlaying(page = 1) {
  return call(`/movie/now_playing?page=${page}`);
}

export async function fetchMovie(id: string | number) {
  if ((id === undefined || id === null) && id !== 0) throw new Error("fetchMovie requires an id");
  return call(`/movie/${id}?append_to_response=videos,credits`);
}
