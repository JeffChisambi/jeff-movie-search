import { Star } from "lucide-react";
import { Movie } from "@/data/moviesData";

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  const releaseYear = new Date(movie.release_date).getFullYear();
  const shortOverview =
    movie.overview.length > 120
      ? movie.overview.substring(0, 120) + "..."
      : movie.overview;

  return (
    <div className="movie-card group">
      {/* Poster */}
      <div className="relative aspect-[2/3] bg-muted overflow-hidden">
        <img
          src={movie.poster_path}
          alt={`${movie.title} (${releaseYear}) - Movie poster`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-1">
          {movie.title}
        </h3>
        
        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
          <span>{releaseYear}</span>
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            {movie.vote_average.toFixed(1)}
          </span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {shortOverview}
        </p>

        <div className="text-xs text-muted-foreground">
          Popularity: {movie.popularity.toFixed(0)}
        </div>
      </div>
    </div>
  );
};
