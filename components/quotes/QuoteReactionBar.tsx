import { QUERY_KEYS } from '@/config/queryKeys';
import { likeQuote } from '@/services/http';
import { Quote } from '@/types/dataTypes';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FC } from 'react';

const QuoteReactionBar: FC<{
  quote: Quote;
}> = (props) => {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: () => likeQuote(props.quote.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.justQuote });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.justMovie });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.justQuotes });
    },
  });

  return (
    <div className='flex flex-row gap-8 items-center'>
      <div className='flex flex-row gap-4 items-center'>
        <p className='text-xl'>{props.quote?.comments_count}</p>
        <i className='bi bi-chat-square text-[2rem] pt-2'></i>
      </div>
      <div className='flex flex-row gap-4 items-center'>
        <p className='text-xl'>{props.quote?.likes_count}</p>
        <button onClick={() => mutate()} className='text-[2rem] pt-1'>
          <i
            className={`bi ${props.quote?.has_liked ? 'text-red-500 bi-heart-fill' : 'bi-heart'}`}
          ></i>
        </button>
      </div>
    </div>
  );
};

export default QuoteReactionBar;
