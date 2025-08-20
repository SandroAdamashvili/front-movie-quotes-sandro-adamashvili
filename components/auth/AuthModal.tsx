import { AuthModalProps } from '@/types/props';
import { FC } from 'react';

const AuthModal: FC<AuthModalProps> = ({
  title,
  paragraph,
  isForm,
  children,
  onClose,
  image,
}) => {
  return (
    <>
      <div className='fixed inset-0 bg-black/50 z-20' onClick={onClose} />
      <div className='fixed flex justify-center md:w-auto w-full md:h-auto h-full items-center z-40 md:top-1/2 md:-translate-y-1/2'>
        <div
          className={`md:bg-none md:bg-[#222030] md:rounded-xl md:h-auto h-full ${isForm ? 'md:w-150.25 w-full py-13.25 md:px-30 px-8.5' : 'md:w-134.5 w-full py-18 md:px-21.5 px-8.5'} flex flex-col items-center justify-center bg-gradient-to-b from-[#181623] via-[#191725] to-[#0D0B14] relative`}
        >
          <button
            className='md:hidden absolute top-8 right-8'
            onClick={onClose}
          >
            <i className='bi bi-x text-2xl'></i>
          </button>
          <div
            className={`flex flex-col items-center w-full rounded-[0.625rem] md:bg-none md:px-0 md:py-0 ${!isForm && 'px-10.75 py-8.5 bg-gradient-to-br from-black/0.5 via-white/3 to-white/10'}`}
          >
            {!isForm && image && <div className='text-[#302B63]'>{image}</div>}
            <h1
              className={`md:text-[2rem] font-medium leading-[120%] text-center ${isForm ? 'mb-3 text-2xl' : 'mb-8 text-[2rem]'}`}
            >
              {title}
            </h1>
            <p
              className={`${isForm ? 'text-[#6C757D]' : 'text-white mb-10'} leading-[150%] text-center`}
            >
              {paragraph}
            </p>
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthModal;
