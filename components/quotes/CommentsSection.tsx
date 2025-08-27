import { useComment } from '@/hooks/quotes/useComment';
import { User } from '@/types/contextTypes';
import { Comment, Quote } from '@/types/dataTypes';
import Image from 'next/image';
import { FC } from 'react';

const CommentsSection: FC<{ quote: Quote; user: User | null }> = ({
  quote,
  user,
}) => {
  const { register, handleSubmit, onSubmit, comments, t } = useComment(
    quote,
    user,
  );

  return (
    <>
      <ol className='flex flex-col gap-6 mb-8'>
        {comments.map((comment: Comment) => (
          <li
            key={comment.id}
            className='flex flex-col gap-3 sm:flex-row sm:gap-6'
          >
            <div className='flex flex-row gap-4 items-center sm:block'>
              {comment.user && (
                <Image
                  src={comment.user.avatar}
                  alt='comment user avatar'
                  width={52}
                  height={52}
                  className='w-10 h-10 sm:w-13 sm:h-13 rounded-full shrink-0'
                />
              )}
              <p className='font-medium block sm:hidden'>{comment.user.name}</p>
            </div>

            <div className='w-full flex flex-col break-all'>
              <p className='text-xl font-medium py-2.75 hidden sm:block'>
                {comment.user.name}
              </p>
              <p className='sm:text-xl mb-6 break-words'>{comment.text}</p>
              <div className='border-t border-[#EFEFEF4D]' />
            </div>
          </li>
        ))}
      </ol>
      <div className='flex flex-row gap-6 items-center'>
        {user && (
          <Image
            src={user?.avatar || ''}
            alt='user avatar'
            width={52}
            height={52}
            className='w-10 h-10 sm:w-13 sm:h-13 rounded-full shrink-0'
          />
        )}
        <form
          className='w-full bg-[#24222F] rounded-[0.625rem] flex flex-row items-center px-6.75 py-2.75'
          onSubmit={handleSubmit(onSubmit)}
        >
          <input
            placeholder={t('write_comment')}
            className='w-full sm:text-xl focus:outline-none'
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
