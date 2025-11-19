import { useState } from "react";
import { cn } from "@/lib/utils";

const genres = [
  "Trending",
  "Adventure",
  "Action",
  "Comedy",
  "Crime",
  "Drama",
  "Fantasy",
  "Horror",
];

export const GenreFilter = () => {
  const [activeGenre, setActiveGenre] = useState("Action");

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => setActiveGenre(genre)}
          className={cn(
            "genre-pill whitespace-nowrap",
            activeGenre === genre ? "genre-pill-active" : "genre-pill-inactive"
          )}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};
