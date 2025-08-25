import { QUERY_KEYS } from '@/config/queryKeys';
import { deleteMovie, getMovie, getMovieObj } from '@/services/http';
import { QuoteModal } from '@/types/props';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export const useMovieDetail = () => {
  const t = useTranslations('movie-detail');
  const router = useRouter();
  const { id } = router.query;

  const [editMovieModalOpen, setEditMovieModalOpen] = useState(false);
  const [quoteModal, setQuoteModal] = useState<QuoteModal>({
    modal: null,
    id: null,
  });
  const [quoteMenuId, setQuoteMenuId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.movie(id as string, router.locale as string),
    queryFn: () => getMovie(id as string, router.locale as string),
    enabled: !!id,
  });

  const { data: movieObj } = useQuery({
    queryKey: QUERY_KEYS.movieId(id as string),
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

  const handleQuoteModalClose = () => {
    setQuoteModal({ modal: null, id: null });
  };

  useEffect(() => {
    if (quoteModal !== null || editMovieModalOpen) {
      setQuoteMenuId(null);
    }
  }, [quoteModal, editMovieModalOpen]);

  return {
    editMovieModalOpen,
    setEditMovieModalOpen,
    data,
    isLoading,
    movieObj,
    handleDeleteMovie,
    deletionPending,
    quoteModal,
    setQuoteModal,
    handleQuoteModalClose,
    quoteMenuId,
    setQuoteMenuId,
    t,
  };
};
