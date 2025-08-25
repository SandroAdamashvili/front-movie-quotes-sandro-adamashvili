import { DashboardHeaderProps } from '@/types/props';
import { FC } from 'react';
import DashboardSearch from './DashboardSearch';
import { useTranslations } from 'next-intl';

const DashboardHeader: FC<DashboardHeaderProps> = (props) => {
  const t = useTranslations('news-feed');

  return (
    <div className='flex flex-row gap-8 items-center'>
      <button
        className={`${!props.searchOpen && 'flex-1'} flex flex-row gap-4 items-center lg:bg-[#24222F] rounded-[0.625rem] px-8.75 lg:px-4 py-8 lg:py-2.75 shrink-0`}
        onClick={props.openAddQuoteModal}
      >
        <i className='bi bi-pencil-square text-2xl pt-1'></i>
        <p className='text-base sm:text-xl'>{t('write_new_quote')}</p>
      </button>
      <div className={`hidden lg:block ${props.searchOpen && 'w-full'}`}>
        <DashboardSearch
          searchOpen={props.searchOpen}
          searchValue={props.searchValue}
          setSearchOpen={props.setSearchOpen}
          setSearchValue={props.setSearchValue}
        />
      </div>
    </div>
  );
};

export default DashboardHeader;
