import { useQuoteReaction } from '@/hooks/quotes/useQuoteReaction';
import { Quote } from '@/types/dataTypes';
import { FC } from 'react';

const QuoteReactionBar: FC<{
  quote: Quote;
}> = (props) => {
  const { likesCount, commentsCount, handleLike, hasLiked } = useQuoteReaction(
    props.quote,
  );

  return (
    <div className='flex flex-row gap-8 items-center'>
      <div className='flex flex-row gap-4 items-center'>
        <p className='text-xl'>{commentsCount}</p>
        <i className='bi bi-chat-square text-2xl sm:text-[2rem] pt-2'></i>
      </div>
      <div className='flex flex-row gap-4 items-center'>
        <p className='text-xl'>{likesCount}</p>
        <button onClick={handleLike} className='text-2xl sm:text-[2rem] pt-1'>
          <i
            className={`bi ${hasLiked ? 'text-red-500 bi-heart-fill' : 'bi-heart'}`}
          ></i>
        </button>
      </div>
    </div>
  );
};

export default QuoteReactionBar;
