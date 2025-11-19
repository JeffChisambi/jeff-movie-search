import poster1 from "@/assets/poster1.jpg";
import poster2 from "@/assets/poster2.jpg";
import poster3 from "@/assets/poster3.jpg";
import poster4 from "@/assets/poster4.jpg";
import poster5 from "@/assets/poster5.jpg";
import poster6 from "@/assets/poster6.jpg";

export interface Movie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | any; // Can be URL string or imported image
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface MoviesData {
  page: number;
  results: Movie[];
}

export const moviesData: MoviesData = {
  page: 1,
  results: [
    {
      adult: false,
      backdrop_path: "/backdrop1.jpg",
      genre_ids: [18, 27, 14],
      id: 1,
      original_language: "en",
      original_title: "Shadow Creatures",
      overview:
        "A scientist accidentally opens a portal to a world of shadow monsters, causing chaos across the city.",
      popularity: 512.42,
      poster_path: poster1,
      release_date: "2025-08-10",
      title: "Shadow Creatures",
      video: false,
      vote_average: 7.5,
      vote_count: 230
    },
    {
      adult: false,
      backdrop_path: "/backdrop2.jpg",
      genre_ids: [28, 35, 10751],
      id: 2,
      original_language: "en",
      original_title: "Dad Patrol",
      overview:
        "Two fathers uncover a secret agency while searching for their kids' stolen bicycles.",
      popularity: 300.3,
      poster_path: poster2,
      release_date: "2025-11-05",
      title: "Dad Patrol",
      video: false,
      vote_average: 6.8,
      vote_count: 89
    },
    {
      adult: false,
      backdrop_path: "/backdrop3.jpg",
      genre_ids: [28, 878, 12],
      id: 3,
      original_language: "en",
      original_title: "Galaxy Hunt",
      overview:
        "A rogue pilot partners with an alien rebel to stop a dangerous weapon from being activated.",
      popularity: 410.8,
      poster_path: poster3,
      release_date: "2025-12-01",
      title: "Galaxy Hunt",
      video: false,
      vote_average: 7.1,
      vote_count: 312
    },
    {
      adult: false,
      backdrop_path: "/backdrop4.jpg",
      genre_ids: [28, 53, 80],
      id: 4,
      original_language: "en",
      original_title: "Undercover Streets",
      overview:
        "A former detective goes undercover to infiltrate a criminal syndicate that controls the city.",
      popularity: 290.55,
      poster_path: poster4,
      release_date: "2025-09-23",
      title: "Undercover Streets",
      video: false,
      vote_average: 7.9,
      vote_count: 990
    },
    {
      adult: false,
      backdrop_path: "/backdrop5.jpg",
      genre_ids: [12, 16, 10751],
      id: 5,
      original_language: "en",
      original_title: "Ocean Warriors",
      overview:
        "A group of marine biologists discover an ancient civilization beneath the ocean and must protect it from exploitation.",
      popularity: 425.7,
      poster_path: poster5,
      release_date: "2025-07-15",
      title: "Ocean Warriors",
      video: false,
      vote_average: 8.2,
      vote_count: 456
    },
    {
      adult: false,
      backdrop_path: "/backdrop6.jpg",
      genre_ids: [35, 10749],
      id: 6,
      original_language: "en",
      original_title: "Love in Transit",
      overview:
        "Two strangers meet on a cross-country train journey and discover that sometimes the best destinations are unplanned.",
      popularity: 267.4,
      poster_path: poster6,
      release_date: "2025-10-20",
      title: "Love in Transit",
      video: false,
      vote_average: 7.3,
      vote_count: 178
    }
  ]
};
