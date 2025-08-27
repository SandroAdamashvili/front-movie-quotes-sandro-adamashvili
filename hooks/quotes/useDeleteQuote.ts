import { QUERY_KEYS } from '@/config/queryKeys';
import { deleteQuote } from '@/services/http';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteQuote = () => {
  const queryClient = useQueryClient();

  const { mutate: handleDeleteQuote } = useMutation({
    mutationFn: deleteQuote,
    onSuccess: () => {
      console.log('successfully deleted quote');
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.justMovie,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.justQuotes,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.justNotifications,
      });
    },
    onError: (error) => console.log('deletion failed:', error),
  });

  return { handleDeleteQuote };
};
