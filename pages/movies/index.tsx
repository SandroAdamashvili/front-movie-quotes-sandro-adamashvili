import AddMovieModal from '@/components/movies/AddMovieModal';
import MovieSearch from '@/components/movies/MovieSearch';
import Loader from '@/components/shared/Loader';
import PageLayout from '@/components/shared/PageLayout';
import { useMovieList } from '@/hooks/movies/useMovieList';
import { loadMessages } from '@/services/http';
import { Movie } from '@/types/dataTypes';
import { GetStaticPropsContext } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

const Movies: FC = () => {
  const {
    addMovieModalOpen,
    setAddMovieModalOpen,
    searchOpen,
    setSearchOpen,
    searchValue,
    setSearchValue,
    data,
    isLoading,
    t,
  } = useMovieList();

  return (
    <PageLayout>
      {isLoading ? (
        <Loader />
      ) : (
        <div className='px-10 lg:px-0 lg:ml-20 relative w-full'>
          {addMovieModalOpen && (
            <AddMovieModal onClose={() => setAddMovieModalOpen(false)} />
          )}
          <div className='mb-8.5 mt-5 lg:mt-0 lg:mb-14 flex flex-row items-start md:items-center justify-between w-full'>
            <span className='text-2xl font-medium md:block flex flex-col gap-1.75'>
              {t('my_list_of_movies')}{' '}
              <span className='text-base md:text-2xl'>
                ({t('total')} {data.movie_count})
              </span>
            </span>
            <div className='flex flex-row gap-8 items-center'>
              <div className='hidden lg:block'>
                <MovieSearch
                  searchOpen={searchOpen}
                  searchValue={searchValue}
                  setSearchOpen={setSearchOpen}
                  setSearchValue={setSearchValue}
                />
              </div>

              <button
                className='flex flex-row items-center gap-2 px-3.25 md:px-4.25 py-1.75 md:py-2.25 bg-[#E31221] rounded-sm shrink-0'
                onClick={() => setAddMovieModalOpen(true)}
              >
                <i className='bi bi-plus-square'></i>
                <p className='md:text-xl'>{t('add_movie')}</p>
              </button>
            </div>
          </div>
          <ol className='flex flex-row flex-wrap gap-10 justify-center'>
            {data.movies.map((movie: Movie) => (
              <li
                key={movie.id}
                className='mb-15 flex flex-col items-center w-110'
              >
                <Link
                  href={`/movies/${movie.id}`}
                  className='flex flex-col items-start gap-4'
                >
                  <Image
                    src={movie.poster}
                    alt='movie poster'
                    width={440}
                    height={371}
                    className='w-89.5 h-75.5 sm:w-110 sm:h-92.75 rounded-xl object-cover'
                  />
                  <p className='text-2xl font-medium'>
                    {movie.title} ({movie.release_year})
                  </p>
                  <div className='flex flex-row gap-3 items-center'>
                    <p className='text-xl font-medium'>{movie.quotes_count}</p>
                    <i className='bi bi-chat-quote text-[2rem]'></i>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
    </PageLayout>
  );
};

export default Movies;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const messages = await loadMessages(locale!);
  return { props: { messages } };
}
