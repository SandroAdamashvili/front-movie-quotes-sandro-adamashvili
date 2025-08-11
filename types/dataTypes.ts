export type Movie = {
  id: string;
  title: string;
  release_year: number;
  poster: string;
  genres: string[];
  description: string;
  director: string;
  quotes_count: number;
};

export type Quote = {
  id: string;
  movie_id: string;
  text: string;
  image: string;
};
