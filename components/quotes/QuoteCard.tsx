import Image from 'next/image';
import { FC } from 'react';
import QuoteCardMenu from './QuoteCardMenu';
import QuoteReactionBar from './QuoteReactionBar';
import { QuoteCardProps } from '@/types/props';

const QuoteCard: FC<QuoteCardProps> = (props) => {
  return (
    <li className='bg-[#11101A] px-8 py-6 max-w-202.25 flex flex-col gap-6 rounded-[0.625rem] relative'>
      <div className='absolute right-8 bottom-5 top-auto md:top-6 md:bottom-auto'>
        <button
          onClick={() =>
            props.setQuoteMenuId((prev) =>
              prev === props.quote.id ? null : props.quote.id,
            )
          }
        >
          <i className='bi bi-three-dots text-2xl'></i>
        </button>

        {props.quoteMenuId === props.quote.id && (
          <QuoteCardMenu
            id={props.quote.id}
            setQuoteModal={props.setQuoteModal}
            onClose={() => props.setQuoteMenuId(null)}
          />
        )}
      </div>

      <div className='flex flex-col md:flex-row gap-6 md:gap-8.5 items-start md:items-center'>
        <Image
          src={props.quote.image}
          alt='quote image'
          width={226}
          height={140}
          className='rounded-xs object-cover w-full md:w-56.5 h-35'
        />
        <p className='text-2xl italic'>
          {props.quote.text.length > 100
            ? `${props.quote.text.slice(0, 100)} ...`
            : props.quote.text}
        </p>
      </div>
      <span className='w-full border-t border-[#EFEFEF33]' />
      <QuoteReactionBar quote={props.quote} />
    </li>
  );
};

export default QuoteCard;
