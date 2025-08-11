import { useUser } from '@/store/UserContext';
import { useDeleteQuote } from './useDeleteQuote';
import { useQuery } from '@tanstack/react-query';
import { viewQuote } from '@/services/http';

export const useViewQuote = (id: string) => {
  const { user } = useUser();
  const { handleDeleteQuote } = useDeleteQuote();

  const { data: quote } = useQuery({
    queryKey: ['quote', id],
    queryFn: () => viewQuote(id),
  });

  return { user, handleDeleteQuote, quote };
};
