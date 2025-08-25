import EditMovieModal from '@/components/movies/EditMovieModal';
import MovieGenres from '@/components/movies/MovieGenres';
import AddQuoteModal from '@/components/quotes/AddQuoteModal';
import EditQuoteModal from '@/components/quotes/EditQuoteModal';
import QuoteCard from '@/components/quotes/QuoteCard';
import ViewQuoteModal from '@/components/quotes/ViewQuoteModal';
import Loader from '@/components/shared/Loader';
import PageLayout from '@/components/shared/PageLayout';
import { useMovieDetail } from '@/hooks/movies/useMovieDetail';
import { loadMessages } from '@/services/http';
import { Quote } from '@/types/dataTypes';
import { GetStaticPropsContext } from 'next';
import Image from 'next/image';

const MovieDetailPage = () => {
  const {
    editMovieModalOpen,
    setEditMovieModalOpen,
    data,
    isLoading,
    movieObj,
    handleDeleteMovie,
    deletionPending,
    quoteModal,
    setQuoteModal,
    handleQuoteModalClose,
    quoteMenuId,
    setQuoteMenuId,
    t,
  } = useMovieDetail();

  const movie = data?.movie;
  const quotes = data?.quotes;

  if (isLoading || deletionPending) return <Loader />;

  return (
    <PageLayout>
      {quoteModal.modal === 'view' && (
        <ViewQuoteModal
          id={`${quoteModal.id}`}
          onClose={handleQuoteModalClose}
          setQuoteModal={setQuoteModal}
        />
      )}
      {quoteModal.modal === 'add' && (
        <AddQuoteModal onClose={handleQuoteModalClose} movie={movie} />
      )}
      {quoteModal.modal === 'edit' && (
        <EditQuoteModal
          onClose={handleQuoteModalClose}
          id={`${quoteModal.id}`}
        />
      )}
      <div className='lg:ml-20 mb-20 mt-10 lg:mt-0 w-full'>
        {editMovieModalOpen && (
          <EditMovieModal
            onClose={() => setEditMovieModalOpen(false)}
            movie={movieObj}
          />
        )}
        <h1 className='hidden lg:block text-2xl font-medium mb-8.25'>
          {t('movie_description')}
        </h1>
        <div className='px-8.75 lg:px-0 w-full flex flex-col 2xl:flex-row gap-6 lg:gap-5.25'>
          <Image
            src={movie.poster}
            alt='movie poster'
            width={809}
            height={441}
            className='w-full h-75.5 lg:w-202.25 sm:h-110.25 rounded-xl object-cover'
          />
          <div className='flex-1 min-w-0 flex-col items-start'>
            <div className='flex flex-col [@media(min-width:105rem)]:flex-row gap-2 justify-between items-start [@media(min-width:105rem)]:items-center mb-6'>
              <h1 className='text-2xl text-[#DDCCAA] font-medium'>
                {movie.title} ({movie.release_year})
              </h1>
              <div className='flex flex-row gap-6.25 items-center px-6.75 py-2.5 bg-[#24222F] rounded-[0.625rem]'>
                <button>
                  <i
                    className='bi bi-pencil text-xl'
                    onClick={() => setEditMovieModalOpen(true)}
                  ></i>
                </button>
                <span className='border-r border-[#6C757D] h-4' />
                <button onClick={() => handleDeleteMovie()}>
                  <i className='bi bi-trash3 text-xl'></i>
                </button>
              </div>
            </div>
            <MovieGenres movie={movie} />
            <div className='flex flex-row gap-2.5 items-center my-5'>
              <p className='text-lg text-[#CED4DA] font-bold'>
                {t('director')}:
              </p>
              <p className='text-lg font-medium break-all'>{movie.director}</p>
            </div>
            <p className='text-[#CED4DA] md:text-lg break-words'>
              {movie.description}
            </p>
            <button
              className='md:hidden flex flex-row items-center gap-2 px-4.25 py-2.25 bg-[#E31221] rounded-sm my-8'
              onClick={() => setQuoteModal({ modal: 'add' })}
            >
              <i className='bi bi-plus-square'></i>
              <p className='text-xl'>{t('add_quote')}</p>
            </button>
            <div className='md:hidden w-full border-t border-[#6C757D]' />
          </div>
        </div>
        <div className='flex flex-col gap-15'>
          <div className='px-8.75 lg:px-0 flex flex-row gap-4 mt-10 items-center'>
            <span className='text-2xl md:block flex flex-col'>
              {t('quotes')}{' '}
              <span className='text-base md:text-2xl'>
                ({t('total')} {movie.quotes_count})
              </span>
            </span>
            <span className='hidden md:block border-r border-[#6C757D] h-6.5' />
            <button
              className='hidden md:flex flex-row items-center gap-2 px-4.25 py-2.25 bg-[#E31221] rounded-sm'
              onClick={() => setQuoteModal({ modal: 'add' })}
            >
              <i className='bi bi-plus-square'></i>
              <p className='text-xl'>{t('add_quote')}</p>
            </button>
          </div>
          <ol className='px-0 md:px-8.75 lg:px-0 flex flex-col gap-10'>
            {quotes.map((quote: Quote) => (
              <QuoteCard
                key={quote.id}
                quote={quote}
                setQuoteModal={setQuoteModal}
                quoteMenuId={quoteMenuId}
                setQuoteMenuId={setQuoteMenuId}
              />
            ))}
          </ol>
        </div>
      </div>
    </PageLayout>
  );
};

export default MovieDetailPage;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const messages = await loadMessages(locale!);
  return {
    props: { messages },
  };
}

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking',
  };
}
