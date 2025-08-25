import Image from 'next/image';
import { FC } from 'react';
import QuoteReactionBar from './QuoteReactionBar';
import { ViewQuoteModalProps } from '@/types/props';
import { useViewQuote } from '@/hooks/quotes/useViewQuote';
import CommentsSection from './CommentsSection';

const ViewQuoteModal: FC<ViewQuoteModalProps> = (props) => {
  const { user, handleDeleteQuote, quote, t } = useViewQuote(props.id);

  return (
    <>
      <div className='fixed inset-0 bg-black/50 z-30' onClick={props.onClose} />
      <div className='fixed flex justify-center items-start z-40 left-1/2 top-0 lg:top-auto -translate-x-1/2 overflow-y-auto max-h-screen hide-scroll'>
        <div className='w-screen lg:w-240 bg-[#11101A] rounded-xl py-8 mb-0 lg:mb-40 animate-fade-up animate-once animate-duration-300'>
          <div className='flex flex-row justify-between items-center px-8 mb-6'>
            <div className='flex flex-row gap-6.25 items-center text-xl'>
              <button
                onClick={() =>
                  props.setQuoteModal({ modal: 'edit', id: props.id })
                }
              >
                <i className='bi bi-pencil pt-1'></i>
              </button>
              <span className='h-4 border-r border-[#6C757D]' />
              <button
                onClick={() => {
                  handleDeleteQuote(props.id);
                  props.setQuoteModal({ modal: null, id: null });
                }}
              >
                <i className='bi bi-trash3 pt-1'></i>
              </button>
            </div>
            <h1 className='hidden sm:block text-2xl font-medium'>
              {t('view_quote')}
            </h1>
            <button onClick={props.onClose}>
              <i className='bi bi-x text-[2rem] text-[#CED4DA]'></i>
            </button>
          </div>
          <div className='w-full border-t border-[#EFEFEF33] mb-7.5' />
          <div className='px-8'>
            <div className='flex flex-row gap-4 items-center text-xl mb-7'>
              {user && (
                <Image
                  src={user?.avatar || ''}
                  alt='user avatar'
                  width={60}
                  height={60}
                  className='rounded-full w-10 h-10 md:w-15 md:h-15'
                />
              )}
              <p>{user?.name}</p>
            </div>
            <div className='h-21.5 md:h-auto flex flex-row gap-4 items-start md:items-center pl-3.25 pr-5 py-2.25 border border-[#6C757DB2] rounded-sm mb-4'>
              <p className='w-full md:text-2xl italic text-wrap break-words'>
                {quote?.text.en}
              </p>
              <p className='md:text-xl text-[#6C757D]'>Eng</p>
            </div>
            <div className='h-21.5 md:h-auto flex flex-row gap-4 items-start md:items-center pl-3.25 pr-5 py-2.25 border border-[#6C757DB2] rounded-sm mb-8'>
              <p className='w-full md:text-2xl italic text-wrap break-words'>
                {quote?.text.ka}
              </p>
              <p className='md:text-xl text-[#6C757D]'>ქარ</p>
            </div>
            {quote && (
              <Image
                src={quote?.image}
                alt='quote image'
                width={897}
                height={513}
                className='rounded-[0.625rem] mb-8 w-224.25 h-75 sm:h-128.25 object-cover'
              />
            )}
            <div className='mb-11'>
              <QuoteReactionBar quote={quote} />
            </div>
            <CommentsSection quote={quote} user={user} />
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewQuoteModal;
