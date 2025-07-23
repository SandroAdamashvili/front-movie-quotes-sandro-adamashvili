import { FC } from 'react';
import TickIcon from '@/public/assets/tick-icon.svg';
import Image from 'next/image';

const Checkbox: FC<{ label: string }> = ({ label, ...props }) => {
  return (
    <div className='flex flex-row items-center gap-2 relative'>
      <div className='inline-flex items-center'>
        <label className='flex items-center cursor-pointer relative'>
          <input
            type='checkbox'
            className='peer h-4 w-4 cursor-pointer transition-all appearance-none rounded-sm bg-white'
            id='check-custom-style'
            {...props}
          />
          <span className='absolute text-black opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5'>
            <Image src={TickIcon} alt='tick icon' />
          </span>
        </label>
      </div>
      <label htmlFor='default-checkbox' className='leading-[150%]'>
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
