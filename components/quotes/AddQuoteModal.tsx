import { FC, useState } from 'react';
import MainButton from '../shared/MainButton';
import Image from 'next/image';
import { Movie } from '@/types/dataTypes';
import MovieGenres from '../movies/MovieGenres';
import QuoteTextInput from './QuoteTextInput';
import { useAddQuote } from '@/hooks/quotes/useAddQuote';
import QuoteImageUpload from './QuoteImageUpload';
import AddQuoteMovies from './AddQuoteMovies';

const AddQuoteModal: FC<{ onClose: () => void; movie?: Movie }> = (props) => {
  const [movie, setMovie] = useState(props.movie || null);

  const {
    user,
    imagePreview,
    imageInputRef,
    imageError,
    register,
    errors,
    handleSubmit,
    handleImageChange,
    onSubmit,
    t,
    v,
  } = useAddQuote(props.onClose, movie?.id);

  return (
    <>
      <div className='fixed inset-0 bg-black/50 z-30' onClick={props.onClose} />
      <div className='fixed flex justify-center items-start z-40 left-1/2 top-0 lg:top-auto -translate-x-1/2 overflow-y-auto max-h-screen hide-scroll'>
        <div className='w-screen min-h-screen h-full lg:h-fit lg:min-h-0 lg:w-240 bg-[#11101A] rounded-xl py-8 lg:mb-40 animate-fade-up animate-once animate-duration-300'>
          <div className='flex flex-row justify-center px-8 mb-6 relative'>
            <h1 className='text-xl md:text-2xl font-medium'>
              {t('add_quote')}
            </h1>
            <button onClick={props.onClose} className='absolute right-8'>
              <i className='bi bi-x text-2xl md:text-[2rem] text-[#CED4DA]'></i>
            </button>
          </div>
          <div className='w-full border-t border-[#EFEFEF33] mb-7.5' />
          <div className='px-8'>
            <div className='flex flex-row gap-4 items-center text-xl mb-7'>
              <Image
                src={user?.avatar || ''}
                alt='user avatar'
                width={60}
                height={60}
                className='w-10 h-10 md:w-15 md:h-15 rounded-full'
              />
              <p>{user?.name}</p>
            </div>
            {movie && (
              <div className='flex flex-row gap-6.75 items-center bg-[#000000] sm:bg-transparent sm:p-0 px-2 py-4 w-full rounded-sm'>
                <Image
                  src={movie.poster}
                  alt='movie poster'
                  width={290}
                  height={158}
                  className='rounded-xl w-28 h-20.5 sm:w-72.5 sm:h-39.5 object-cover'
                />
                <div className='flex flex-col sm:gap-5'>
                  <h3 className='sm:text-2xl text-[#DDCCAA] font-medium'>
                    {movie.title} ({movie.release_year})
                  </h3>
                  <div className='hidden sm:block'>
                    <MovieGenres movie={movie} />
                  </div>
                  <div className='flex flex-row gap-2.5 items-center md:text-lg leading-[150%]'>
                    <p className='break-all'>
                      <span className='text-[#CED4DA] font-bold'>
                        {t('director')}:
                      </span>{' '}
                      <span className='font-medium'>{movie.director}</span>
                    </p>
                  </div>
                  <div className='sm:hidden mt-2'>
                    <MovieGenres movie={movie} />
                  </div>
                </div>
              </div>
            )}
            <form className='mt-7.5' onSubmit={handleSubmit(onSubmit)}>
              <div className={`${!props.movie && 'hidden'} sm:hidden mb-4`}>
                <QuoteImageUpload
                  handleImageChange={handleImageChange}
                  imageInputRef={imageInputRef}
                  imagePreview={imagePreview}
                  imageError={imageError}
                />
              </div>
              <QuoteTextInput
                placeholder='"Quote in English."'
                lang='Eng'
                errorName={errors.quote_eng}
                {...register('quote_eng', {
                  required: v('required_quote_eng'),
                  pattern: {
                    value:
                      /^[A-Za-z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: v('english_letters_only'),
                  },
                })}
              />
              <QuoteTextInput
                placeholder='“ციტატა ქართულ ენაზე”'
                lang='ქარ'
                errorName={errors.quote_geo}
                {...register('quote_geo', {
                  required: v('required_quote_geo'),
                  pattern: {
                    value:
                      /^[\u10A0-\u10FF0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: v('georgian_letters_only'),
                  },
                })}
              />
              <div className={`${props.movie && 'hidden'} sm:block mt-5.5`}>
                <QuoteImageUpload
                  handleImageChange={handleImageChange}
                  imageInputRef={imageInputRef}
                  imagePreview={imagePreview}
                  imageError={imageError}
                />
              </div>
              {!props.movie && <AddQuoteMovies setMovie={setMovie} />}

              <div className='mt-8 sm:mt-15'>
                <MainButton btnText={t('add_quote_btn')} />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddQuoteModal;
