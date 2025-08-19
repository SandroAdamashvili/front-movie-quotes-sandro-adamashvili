import { likeQuote } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { Quote } from '@/types/dataTypes';
import { useEchoPublic } from '@laravel/echo-react';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export const useQuoteReaction = (quote: Quote) => {
  const { user } = useUser();
  const [likesCount, setLikesCount] = useState(quote?.likes_count);
  const [commentsCount, setCommentsCount] = useState(quote?.comments_count);
  const [hasLiked, setHasLiked] = useState(quote?.has_liked);

  const { mutate } = useMutation({
    mutationFn: () => likeQuote(quote.id),
    onError: () => {
      setLikesCount(quote?.likes_count);
      setHasLiked(quote?.has_liked);
    },
  });

  useEchoPublic(`quotes`, ['.QuoteLiked', '.QuoteCommented'], (event: any) => {
    console.log('QuoteLiked received:', event);
    if (
      event.quote_id === quote.id &&
      event.likes_count !== undefined &&
      event.user_id !== user?.id
    ) {
      setLikesCount(event.likes_count);
    }
    if (event.quote_id === quote.id && event.comments_count !== undefined) {
      setCommentsCount(event.comments_count);
    }
  });

  useEffect(() => {
    setLikesCount(quote?.likes_count);
    setCommentsCount(quote?.comments_count);
    setHasLiked(quote?.has_liked);
  }, [quote?.likes_count, quote?.has_liked, quote?.comments_count]);

  const handleLike = () => {
    setLikesCount((prev) => {
      return hasLiked ? prev - 1 : prev + 1;
    });
    setHasLiked((prev) => !prev);
    mutate();
  };

  return {
    likesCount,
    commentsCount,
    handleLike,
    hasLiked,
  };
};
