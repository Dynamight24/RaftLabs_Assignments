import MovieCard from "./MovieCard";

export default function MovieRow({
  title,
  movies
}: {
  title: string;
  movies: any[];
}) {
  return (
    <section className="mt-12">
      <h2 className="text-3xl font-bold mb-6">{title}</h2>

      <div className="trending-scroller">
        <div className="inline-flex items-end pl-2">
          {movies.slice(0, 15).map((m, i) => (   // <-- cap at 20
  <div key={m.id} className="flex-none">
    <MovieCard movie={m} />
  </div>
          ))}
        </div>
      </div>
    </section>
  );
}
