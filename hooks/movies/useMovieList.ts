import { QUERY_KEYS } from '@/config/queryKeys';
import { getMovies } from '@/services/http';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export const useMovieList = () => {
  const { locale } = useRouter();
  const [addMovieModalOpen, setAddMovieModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchValue]);

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.movies(locale as string, debouncedSearch),
    queryFn: () => getMovies(locale as string, debouncedSearch),
  });

  return {
    addMovieModalOpen,
    setAddMovieModalOpen,
    searchOpen,
    setSearchOpen,
    searchValue,
    setSearchValue,
    data,
    isLoading,
  };
};
