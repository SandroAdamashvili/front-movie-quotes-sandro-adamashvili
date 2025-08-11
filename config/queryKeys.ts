export const QUERY_KEYS = {
  movies: (locale: string, search: string) =>
    ['movies', locale, search] as const,
  movie: (id: string, locale: string) => ['movie', id, locale],
};
