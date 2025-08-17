import { likeQuote } from '@/services/http';
import { Quote } from '@/types/dataTypes';
import { useEchoPublic } from '@laravel/echo-react';
import { useMutation } from '@tanstack/react-query';
import { FC, useEffect, useState } from 'react';

const QuoteReactionBar: FC<{
  quote: Quote;
}> = (props) => {
  const [likesCount, setLikesCount] = useState(props.quote.likes_count);
  const [commentsCount, setCommentsCount] = useState(
    props.quote.comments_count,
  );
  const [hasLiked, setHasLiked] = useState(props.quote.has_liked);

  const { mutate } = useMutation({
    mutationFn: () => likeQuote(props.quote.id),
    onError: () => {
      setLikesCount(props.quote.likes_count);
      setHasLiked(props.quote.has_liked);
    },
  });

  useEchoPublic(`quotes`, ['.QuoteLiked', '.QuoteCommented'], (event: any) => {
    console.log('QuoteLiked received:', event);
    if (event.quote_id === props.quote.id && event.likes_count !== undefined) {
      setLikesCount(event.likes_count);
    }
    if (
      event.quote_id === props.quote.id &&
      event.comments_count !== undefined
    ) {
      setCommentsCount(event.comments_count);
    }
  });

  useEffect(() => {
    setLikesCount(props.quote.likes_count);
    setHasLiked(props.quote.has_liked);
  }, [props.quote.likes_count, props.quote.has_liked]);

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
        <p className='text-xl'>{commentsCount}</p>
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
