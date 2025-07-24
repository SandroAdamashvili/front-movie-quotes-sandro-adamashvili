import { FC } from 'react';

const Loader: FC = () => {
  return (
    <div className='fixed inset-0 bg-[#10182866] backdrop-blur-[0.063rem] flex items-center justify-center z-50'>
      <div className='w-36.75 h-36.75 border-3 border-[#E31221] border-t-transparent rounded-full animate-spin'></div>
    </div>
  );
};

export default Loader;
