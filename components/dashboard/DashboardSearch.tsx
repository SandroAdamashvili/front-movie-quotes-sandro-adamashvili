import { DashboardSearchProps } from '@/types/props';
import { useTranslations } from 'next-intl';
import { ChangeEvent, FC } from 'react';

const DashboardSearch: FC<DashboardSearchProps> = (props) => {
  const t = useTranslations('news-feed');

  const onMobileSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    props.setSearchValue(value);
  };

  return (
    <>
      {props.searchOpen ? (
        <div className='w-full'>
          <div className='hidden lg:flex flex-row gap-4 text-xl text-[#CED4DA] py-4 animate-fade-left animate-once animate-duration-300'>
            <i className='bi bi-search'></i>
            <input
              type='text'
              placeholder={t('search_placeholder')}
              value={props.searchValue}
              onChange={(e) => props.setSearchValue(e.target.value)}
              className='w-full focus:outline-none'
              autoFocus={true}
            />
            <button>
              <i
                className='bi bi-x'
                onClick={() => {
                  props.setSearchValue('');
                  props.setSearchOpen(false);
                }}
              ></i>
            </button>
          </div>
          <div className='border-b border-[#EFEFEF4D]' />
          <div
            className={`fixed lg:hidden top-0 left-0 w-screen ${props.searchValue.length > 0 ? 'bg-transparent h-fit' : 'bg-[#12101A] h-screen'} z-20`}
          >
            <div className='flex flex-row gap-4.5 items-center bg-[#12101A] px-6 py-4.5 animate-fade-left animate-once animate-duration-300'>
              <button
                onClick={() => {
                  props.setSearchOpen(false);
                  props.setSearchValue('');
                }}
              >
                <i className='bi bi-arrow-left-short text-[2rem] pt-1'></i>
              </button>

              <input
                type='text'
                placeholder={t('search')}
                value={props.searchValue}
                onChange={(e) => onMobileSearchChange(e)}
                className='w-full focus:outline-none text-white placeholder:text-white text-base'
                autoFocus={true}
              />
            </div>
            <div className='w-full border-b border-[#EFEFEF4D]' />
            <div
              className={`pt-6.5 pl-18.5 flex flex-col gap-5.5 ${props.searchValue.length > 0 && 'hidden'}`}
            >
              <p className='text-[#969599]'>
                {t('search_movies').split('@')[0]}{' '}
                <span className='text-white'>@</span>
                {t('search_movies').split('@')[1]}
              </p>
              <p className='text-[#969599]'>
                {t('search_quotes').split('#')[0]}{' '}
                <span className='text-white'>#</span>
                {t('search_quotes').split('#')[1]}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <button
          className='flex flex-row gap-4 items-center lg:text-[#CED4DA] lg:py-4 text-2xl lg:text-xl shrink-0 animate-fade-right animate-once animate-duration-300'
          onClick={() => props.setSearchOpen(true)}
        >
          <i className='bi bi-search pt-1 lg:pt-0'></i>
          <p className='hidden lg:block'>{t('search_by')}</p>
        </button>
      )}
    </>
  );
};

export default DashboardSearch;
