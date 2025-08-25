import { QUERY_KEYS } from '@/config/queryKeys';
import { commentOnQuote } from '@/services/http';
import { User } from '@/types/contextTypes';
import { Comment, Quote } from '@/types/dataTypes';
import { CommentType } from '@/types/formTypes';
import { useEchoPublic } from '@laravel/echo-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

export const useComment = (quote: Quote, user: User | null) => {
  const t = useTranslations('modals');
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm<CommentType>();
  const [comments, setComments] = useState<Comment[]>([]);

  const { mutate } = useMutation({
    mutationFn: (data: CommentType) => commentOnQuote(quote.id, data),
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

  useEffect(() => {
    if (quote?.comments) {
      setComments(quote.comments);
    }
  }, [quote?.comments]);

  useEchoPublic(`quotes`, '.QuoteCommented', (event: any) => {
    if (event.quote_id === quote.id && event.comments_count !== undefined) {
      if (event.comment.user.id !== user?.id) {
        setComments((prev) => [...prev, event.comment]);
      }
    }
  });

  return { register, handleSubmit, onSubmit, comments, t };
};
