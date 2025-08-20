import { MovieSlideProps } from '@/types/props';
import { FC } from 'react';

const MovieSlide: FC<MovieSlideProps> = (props) => {
  return (
    <div
      className='sticky top-0 left-0 w-full h-full bg-fixed bg-cover bg-center'
      style={{ backgroundImage: props.image }}
    >
      <div className='w-full h-full flex flex-col justify-center bg-gradient-to-r from-black to-transparent'>
        <div className='flex flex-row gap-4 md:ml-42.5 ml-8.75'>
          <span className='mt-10 md:w-13.25 w-4.25 h-0.5 border-y border-white' />
          <div className='flex flex-col items-start gap-4'>
            <h1 className='md:text-[3.125rem] text-xl leading-[150%] montserrat-bold whitespace-break-spaces'>
              {props.quote}
            </h1>
            <h4 className='md:text-3xl text-base text-[#D9D9D9] font-bold leading-[150%] whitespace-break-spaces'>
              {props.movieName}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieSlide;
