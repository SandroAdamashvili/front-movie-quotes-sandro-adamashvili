import { Movie } from '@/types/dataTypes';
import { FC } from 'react';

const MovieGenres: FC<{ movie: Movie }> = (props) => {
  return (
    <ol className='flex flex-row gap-2 items-center flex-wrap'>
      {props.movie.genres.map((genre: string) => (
        <li
          key={genre}
          className='px-3 py-1.5 bg-[#6C757D] rounded-sm text-lg text-white font-bold'
        >
          {genre}
        </li>
      ))}
    </ol>
  );
};

export default MovieGenres;
