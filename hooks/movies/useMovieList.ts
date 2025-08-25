import { QUERY_KEYS } from '@/config/queryKeys';
import { getMovies } from '@/services/http';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useDebounce } from 'use-debounce';

export const useMovieList = () => {
  const t = useTranslations('movies');
  const { locale } = useRouter();
  const [addMovieModalOpen, setAddMovieModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [debouncedSearch] = useDebounce(searchValue, 500);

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
    t,
  };
};
