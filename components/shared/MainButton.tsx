import { MainButtonProps } from '@/types/props';
import { FC } from 'react';

const MainButton: FC<MainButtonProps> = ({
  isSmaller = false,
  btnText,
  onClick,
}) => {
  return (
    <button
      className={`w-full leading-[150%] ${isSmaller ? 'md:py-1.75 py-1.25' : 'md:py-2.25 py-1.75 md:text-xl text-base'} md:px-4 px-3.5 bg-[#E31221] rounded-sm text-nowrap`}
      onClick={onClick}
    >
      {btnText}
    </button>
  );
};

export default MainButton;
