import { Quote } from '@/types/dataTypes';
import Image from 'next/image';
import { FC } from 'react';

const MovieQuotes: FC<{ quotes: Quote[] }> = (props) => {
  console.log(props.quotes);

  return (
    <>
      <ol className='flex flex-col gap-10'>
        {props.quotes.map((quote: Quote) => (
          <li
            key={quote.id}
            className='bg-[#11101A] px-8 py-6 w-202.25 flex flex-col gap-6 rounded-[0.625rem] relative'
          >
            <i className='bi bi-three-dots text-2xl absolute right-8 top-6'></i>
            <div className='flex flex-row gap-8.5 items-center'>
              <Image
                src={quote.image}
                alt='quote image'
                width={226}
                height={140}
                className='rounded-xs'
              />
              <p className='text-2xl italic'>
                {quote.text.length > 100
                  ? `${quote.text.slice(0, 100)} ...`
                  : quote.text}
              </p>
            </div>
            <span className='w-full border-t border-[#EFEFEF33]' />
            <div className='flex flex-row gap-8 items-center'>
              <div className='flex flex-row gap-4 items-center'>
                <p className='text-xl'>3</p>
                <i className='bi bi-chat-square text-[2rem] pt-2'></i>
              </div>
              <div className='flex flex-row gap-4 items-center'>
                <p className='text-xl'>10</p>
                <i className='bi bi-heart text-[2rem] pt-2'></i>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
};

export default MovieQuotes;
