import { Quote } from '@/types/dataTypes';
import Image from 'next/image';
import { Dispatch, FC, SetStateAction, useState } from 'react';
import QuoteCardMenu from './QuoteCardMenu';
import QuoteReactionBar from './QuoteReactionBar';
import { QuoteModal } from '@/types/props';

const QuoteCard: FC<{
  quote: Quote;
  setQuoteModal: Dispatch<SetStateAction<QuoteModal>>;
}> = (props) => {
  const [quoteMenuOpen, setQuoteMenuOpen] = useState(false);

  return (
    <li className='bg-[#11101A] px-8 py-6 w-202.25 flex flex-col gap-6 rounded-[0.625rem] relative'>
      <div className='absolute right-8 top-6'>
        <button onClick={() => setQuoteMenuOpen((prev) => !prev)}>
          <i className='bi bi-three-dots text-2xl'></i>
        </button>

        {quoteMenuOpen && (
          <QuoteCardMenu
            id={props.quote.id}
            setQuoteModal={props.setQuoteModal}
          />
        )}
      </div>

      <div className='flex flex-row gap-8.5 items-center'>
        <Image
          src={props.quote.image}
          alt='quote image'
          width={226}
          height={140}
          className='rounded-xs object-cover w-56.5 h-35'
        />
        <p className='text-2xl italic'>
          {props.quote.text.length > 100
            ? `${props.quote.text.slice(0, 100)} ...`
            : props.quote.text}
        </p>
      </div>
      <span className='w-full border-t border-[#EFEFEF33]' />
      <QuoteReactionBar />
    </li>
  );
};

export default QuoteCard;
