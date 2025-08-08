import AddMovieModal from '@/components/movies/AddMovieModal';
import Loader from '@/components/shared/Loader';
import PageLayout from '@/components/shared/PageLayout';
import { getMovies, loadMessages } from '@/services/http';
import { Movie } from '@/types/dataTypes';
import { useQuery } from '@tanstack/react-query';
import { GetStaticPropsContext } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useState } from 'react';

const Movies: FC = () => {
  const { locale } = useRouter();
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['movies', locale],
    queryFn: () => getMovies(locale as string),
  });
  const [addMovieModalOpen, setAddMovieModalOpen] = useState(false);

  return (
    <PageLayout>
      {isLoading ? (
        <Loader />
      ) : (
        <div className='ml-20 relative'>
          {addMovieModalOpen && (
            <AddMovieModal
              onClose={() => setAddMovieModalOpen(false)}
              refetchMovies={refetch}
            />
          )}
          <div className='mb-14 flex flex-row justify-between'>
            <p className='text-2xl font-medium'>
              My list of movies (Total {data.movie_count})
            </p>
            <div>
              <button
                className='flex flex-row items-center gap-2 px-4.25 py-2.25 bg-[#E31221] rounded-sm'
                onClick={() => setAddMovieModalOpen(true)}
              >
                <i className='bi bi-plus-square'></i>
                <p className='text-xl'>Add movie</p>
              </button>
            </div>
          </div>
          <ol className='flex flex-row flex-wrap gap-10 justify-center'>
            {data.movies.map((movie: Movie) => (
              <li key={movie.id} className='mb-15 flex flex-col gap-4 w-110'>
                <Link href={`/movies/${movie.id}`}>
                  <Image
                    src={movie.poster}
                    alt='movie poster'
                    width={440}
                    height={371}
                    className='w-110 h-92.75 rounded-xl object-cover'
                  />
                  <p className='text-2xl font-medium'>
                    {movie.title} ({movie.release_year})
                  </p>
                  <div className='flex flex-row gap-3 items-center'>
                    <p className='text-xl font-medium'>10</p>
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
