import { Movie } from '@/types/dataTypes';
import { FC } from 'react';

const MovieGenres: FC<{ movie: Movie }> = (props) => {
  return (
    <ol className='flex flex-row gap-1 sm:gap-2 items-center flex-wrap'>
      {props.movie.genres.map((genre: string) => (
        <li
          key={genre}
          className='px-2 py-1 sm:px-3 sm:py-1.5 bg-[#6C757D] rounded-sm text-xs sm:text-lg text-white font-bold'
        >
          {genre}
        </li>
      ))}
    </ol>
  );
};

export default MovieGenres;
