import { Hero } from "@/components/Hero";
import { GenreFilter } from "@/components/GenreFilter";
import { MovieCard } from "@/components/MovieCard";
import { moviesData } from "@/data/moviesData";

const Home = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <Hero />

      {/* Genre Filter */}
      <GenreFilter />

      {/* Movies Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {moviesData.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;
