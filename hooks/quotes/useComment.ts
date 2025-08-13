import { QUERY_KEYS } from '@/config/queryKeys';
import { commentOnQuote } from '@/services/http';
import { CommentType } from '@/types/formTypes';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

export const useComment = (id: string) => {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm<CommentType>();

  const { mutate } = useMutation({
    mutationFn: (data: CommentType) => commentOnQuote(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.justQuote });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.justMovie });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.justQuotes });
    },
  });

  const onSubmit = (data: CommentType) => {
    mutate(data);
    reset();
  };

  return { register, handleSubmit, onSubmit };
};
