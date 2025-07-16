import { FC } from 'react';
import ChevronDown from '@/public/assets/chevron-down.svg';
import Image from 'next/image';

const Header: FC = () => {
  return (
    <header className='fixed w-full flex flex-row items-center justify-between px-17.5 mt-6 z-20'>
      <h4 className='text-[#DDCCAA] font-medium'>MOVIE QUOTES</h4>
      <div className='flex flex-row gap-4 items-center'>
        <div className='flex flex-row gap-2 items-center px-5.5 py-1.75'>
          <p className='leading-[150%]'>Eng</p>
          <Image src={ChevronDown} alt='chevron down icon' />
        </div>
        <button className='leading-[150%] py-1.75 px-3.75 bg-[#E31221] rounded-sm'>
          Sign Up
        </button>
        <button className='leading-[150%] py-1.75 px-3.75 border border-white rounded-sm'>
          Log in
        </button>
      </div>
    </header>
  );
};

export default Header;
