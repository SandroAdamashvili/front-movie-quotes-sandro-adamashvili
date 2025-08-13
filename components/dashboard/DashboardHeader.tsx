import { DashboardHeaderProps } from '@/types/props';
import { FC } from 'react';

const DashboardHeader: FC<DashboardHeaderProps> = (props) => {
  return (
    <div className='flex flex-row gap-8 items-center'>
      <button
        className={`${!props.searchOpen && 'flex-1'} flex flex-row gap-4 items-center bg-[#24222F] rounded-[0.625rem] px-4 py-2.75 shrink-0`}
        onClick={props.openAddQuoteModal}
      >
        <i className='bi bi-pencil-square text-2xl pt-1'></i>
        <p className='text-xl'>Write new quote</p>
      </button>
      {props.searchOpen ? (
        <div className='w-full'>
          <div className='flex flex-row gap-4 text-xl text-[#CED4DA] py-4 animate-fade-left animate-once animate-duration-300'>
            <i className='bi bi-search '></i>
            <input
              type='text'
              placeholder='Enter @ to search movies, Enter # to search quotes'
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
        </div>
      ) : (
        <button
          className='flex flex-row gap-4 items-center text-[#CED4DA] py-4 text-xl shrink-0 animate-fade-right animate-once animate-duration-300'
          onClick={() => props.setSearchOpen(true)}
        >
          <i className='bi bi-search text-'></i>
          <p>Search by</p>
        </button>
      )}
    </div>
  );
};

export default DashboardHeader;
