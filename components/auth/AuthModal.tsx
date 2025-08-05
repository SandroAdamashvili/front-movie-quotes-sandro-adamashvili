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
      <div className='fixed flex justify-center items-center z-40 top-1/2 -translate-y-1/2'>
        <div
          className={`bg-[#222030] rounded-xl ${isForm ? 'w-150.25 py-13.25 px-30' : 'w-134.5 py-18 px-21.5'} flex flex-col items-center`}
        >
          {!isForm && image && <div className='text-[#302B63]'>{image}</div>}
          <h1
            className={`text-[2rem] font-medium leading-[120%] text-center ${isForm ? 'mb-3' : 'mb-8'}`}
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
    </>
  );
};

export default AuthModal;
