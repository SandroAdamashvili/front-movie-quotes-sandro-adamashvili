import { FC } from 'react';
import Footer from './Footer';
import MovieSlide from './MovieSlide';
import MainButton from '../shared/MainButton';
import { useTranslations } from 'next-intl';

const Slides: FC = () => {
  const t = useTranslations('landing');

  return (
    <div className='relative w-full h-screen'>
      <div className='h-full sticky top-0 left-0 flex flex-col items-center justify-center gap-6 bg-fixed'>
        <h1 className='text-center text-6xl leading-[150%] font-bold text-[#DDCCAA] montserrat-bold whitespace-break-spaces'>
          {t('headline')}
        </h1>
        <span>
          <MainButton btnText={t('get_started')} />
        </span>
      </div>
      <MovieSlide
        image="url('/assets/landing-image1.png')"
        quote={t('quotes.interstellar')}
        movieName={t('movies.interstellar')}
      />
      <MovieSlide
        image="url('/assets/landing-image2.png')"
        quote={t('quotes.tenenbaums')}
        movieName={t('movies.tenenbaums')}
      />
      <MovieSlide
        image="url('/assets/landing-image3.png')"
        quote={t('quotes.lotr')}
        movieName={t('movies.lotr')}
      />
      <Footer />
    </div>
  );
};

export default Slides;
