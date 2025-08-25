import { QUERY_KEYS } from '@/config/queryKeys';
import { getMovies } from '@/services/http';
import { Movie } from '@/types/dataTypes';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/router';
import { Dispatch, FC, SetStateAction, useState } from 'react';

const AddQuoteMovies: FC<{
  setMovie: Dispatch<SetStateAction<Movie | null>>;
}> = (props) => {
  const t = useTranslations('modals');
  const { locale } = useRouter();
  const [movieSelectOpen, setMovieSelectOpen] = useState(false);

  const { data } = useQuery({
    queryKey: QUERY_KEYS.movies(locale as string, ''),
    queryFn: () => getMovies(locale as string),
  });

  return (
    <div
      className='w-full flex flex-row items-center justify-between px-6 py-8 sm:py-5 mt-5.5 relative bg-black rounded-sm'
      onClick={() => setMovieSelectOpen((prev) => !prev)}
    >
      <div className='flex-1 flex flex-row gap-3 items-center'>
        <i className='bi bi-camera-reels text-2xl sm:text-[2rem]'></i>
        <p className='sm:text-2xl'>{t('choose_movie')}</p>
      </div>
      <i
        className={`bi ${movieSelectOpen ? 'bi-caret-up-fill' : 'bi-caret-down-fill'} text-xl sm:text-2xl`}
      ></i>
      {movieSelectOpen && (
        <div className='absolute w-full left-0 top-25 px-6 py-5 bg-black flex flex-col gap-4 h-40 overflow-y-auto text-lg'>
          {data && data.movies.length === 0 && (
            <h1 className='text-center'>You don&apos;t have movie to add</h1>
          )}
          {data &&
            data.movies.map((movie: Movie) => (
              <div
                key={movie.id}
                onClick={(e) => {
                  e.stopPropagation();
                  props.setMovie(movie);
                  setMovieSelectOpen(false);
                }}
              >
                {movie.title}
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default AddQuoteMovies;
