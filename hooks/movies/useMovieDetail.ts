import { QUERY_KEYS } from '@/config/queryKeys';
import { deleteMovie, getMovie, getMovieObj } from '@/services/http';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { useState } from 'react';

export const useMovieDetail = () => {
  const router = useRouter();
  const { id } = router.query;

  const [editMovieModalOpen, setEditMovieModalOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.movie(id as string, router.locale as string),
    queryFn: () => getMovie(id as string, router.locale as string),
    enabled: !!id,
  });

  const { data: movieObj } = useQuery({
    queryKey: ['movie', id],
    queryFn: () => getMovieObj(id as string),
    enabled: !!id,
  });

  const { mutate: handleDeleteMovie, isPending: deletionPending } = useMutation(
    {
      mutationFn: () => deleteMovie(id as string),
      onSuccess: () => {
        console.log('successfully deleted');
        router.push('/movies');
      },
      onError: (e) => console.log('error: ', e),
    },
  );

  return {
    editMovieModalOpen,
    setEditMovieModalOpen,
    data,
    isLoading,
    movieObj,
    handleDeleteMovie,
    deletionPending,
  };
};
