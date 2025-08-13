import { useComment } from '@/hooks/quotes/useComment';
import { User } from '@/types/contextTypes';
import { Comment, Quote } from '@/types/dataTypes';
import Image from 'next/image';
import { FC } from 'react';

const CommentsSection: FC<{ quote: Quote; user: User | null }> = ({
  quote,
  user,
}) => {
  const { register, handleSubmit, onSubmit } = useComment(quote?.id);

  return (
    <>
      <ol className='flex flex-col gap-6 mb-8'>
        {quote?.comments.map((comment: Comment) => (
          <li key={comment.id} className='flex flex-row gap-6'>
            <Image
              src={comment.user.avatar}
              alt='comment user avatar'
              width={52}
              height={52}
              className='w-13 h-13 rounded-full'
            />
            <div className='w-full flex flex-col break-all'>
              <p className='text-xl font-medium py-2.75'>{comment.user.name}</p>
              <p className='text-xl mb-6 break-words'>{comment.text}</p>
              <div className='border-t border-[#EFEFEF4D]' />
            </div>
          </li>
        ))}
      </ol>
      <div className='flex flex-row gap-6 items-center'>
        <Image
          src={user?.avatar || ''}
          alt='user avatar'
          width={52}
          height={52}
          className='rounded-full'
        />
        <form
          className='w-full bg-[#24222F] rounded-[0.625rem] flex flex-row items-center px-6.75 py-2.75'
          onSubmit={handleSubmit(onSubmit)}
        >
          <input
            placeholder='Write a comment'
            className='w-full text-xl focus:outline-none'
            {...register('text', { required: true })}
          />
          <button>
            <i className='bi bi-send text-xl'></i>
          </button>
        </form>
      </div>
    </>
  );
};

export default CommentsSection;
