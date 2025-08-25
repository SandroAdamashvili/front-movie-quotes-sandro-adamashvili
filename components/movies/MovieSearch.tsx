import { MovieSearchProps } from '@/types/props';
import { useTranslations } from 'next-intl';
import { FC } from 'react';

const MovieSearch: FC<MovieSearchProps> = (props) => {
  const t = useTranslations('movies');

  return (
    <>
      {props.searchOpen ? (
        <div className='w-full h-9.5 flex flex-row gap-2 items-center border border-[#66708566] rounded-3xl px-6 py-5 animate-fade-left animate-once animate-duration-300'>
          <i className='bi bi-search'></i>
          <input
            type='text'
            placeholder={t('search')}
            value={props.searchValue}
            className='w-full bg-transparent outline-none text-xl'
            onChange={(e) => props.setSearchValue(e.target.value)}
            autoFocus={true}
          />
          <div className='h-7 border-r border-[#66708566]' />
          <i
            className='bi bi-x text-2xl mt-1 ml-2 hover:cursor-pointer'
            onClick={() => props.setSearchOpen(false)}
          ></i>
        </div>
      ) : (
        <button
          className='flex flex-row gap-4 items-center text-xl text-[#CED4DA] animate-fade-right animate-once animate-duration-300'
          onClick={() => props.setSearchOpen(true)}
        >
          <i className='bi bi-search text-sm'></i>
          <p>{t('search')}</p>
        </button>
      )}
    </>
  );
};

export default MovieSearch;
