import { MovieCard } from "@/components/MovieCard";
import { GenreFilter } from "@/components/GenreFilter";
import { moviesData } from "@/data/moviesData";

const MoviesPage = () => {
  return (
    <div className="space-y-8">
      {/* Genre Filter */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Browse Movies</h2>
        <GenreFilter />
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {moviesData.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MoviesPage;
