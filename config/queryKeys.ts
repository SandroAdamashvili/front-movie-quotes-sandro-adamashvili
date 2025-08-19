export const QUERY_KEYS = {
  user: ['user'],
  movies: (locale: string, search: string) =>
    ['movies', locale, search] as const,
  movie: (id: string, locale: string) => ['movie', id, locale],
  quote: (id: string) => ['quote', id],
  quotes: (locale: string, debouncedSearch: string) => [
    'quotes',
    locale,
    debouncedSearch,
  ],
  notifications: (id: string) => ['notifications', id],
  verifyEmail: (id: string, hash: string) => ['verify-email', id, hash],
  genres: ['genres'],
  movieId: (id: string) => ['movie', id],
  justMovies: ['movies'],
  justMovie: ['movie'],
  justQuote: ['quote'],
  justQuotes: ['quotes'],
  justNotifications: ['notifications'],
};
