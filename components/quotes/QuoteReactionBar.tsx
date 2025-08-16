import { likeQuote } from '@/services/http';
import { Quote } from '@/types/dataTypes';
import { useEchoPublic } from '@laravel/echo-react';
import { useMutation } from '@tanstack/react-query';
import { FC, useState } from 'react';

const QuoteReactionBar: FC<{
  quote: Quote;
}> = (props) => {
  const [likesCount, setLikesCount] = useState(props.quote.likes_count);
  const [hasLiked, setHasLiked] = useState(props.quote.has_liked);

  const { mutate } = useMutation({
    mutationFn: () => likeQuote(props.quote.id),
    onError: () => {
      setLikesCount(props.quote.likes_count);
      setHasLiked(props.quote.has_liked);
    },
  });

  useEchoPublic(`quotes`, '.QuoteLiked', (event: any) => {
    console.log('QuoteLiked received:', event);
    if (event.quote_id === props.quote.id) {
      setLikesCount(event.likes_count);
    }
  });

  const handleLike = () => {
    setLikesCount((prev) => {
      return hasLiked ? prev - 1 : prev + 1;
    });
    setHasLiked((prev) => !prev);
    mutate();
  };

  return (
    <div className='flex flex-row gap-8 items-center'>
      <div className='flex flex-row gap-4 items-center'>
        <p className='text-xl'>{props.quote?.comments_count}</p>
        <i className='bi bi-chat-square text-[2rem] pt-2'></i>
      </div>
      <div className='flex flex-row gap-4 items-center'>
        <p className='text-xl'>{likesCount}</p>
        <button onClick={handleLike} className='text-[2rem] pt-1'>
          <i
            className={`bi ${hasLiked ? 'text-red-500 bi-heart-fill' : 'bi-heart'}`}
          ></i>
        </button>
      </div>
    </div>
  );
};

export default QuoteReactionBar;
