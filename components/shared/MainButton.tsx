import { MainButtonProps } from '@/types/props';
import { FC } from 'react';

const MainButton: FC<MainButtonProps> = ({
  isSmaller = false,
  btnText,
  onClick,
}) => {
  return (
    <button
      className={`w-full leading-[150%] ${isSmaller ? 'py-1.75 text-base' : 'py-2.25 text-xl'} px-4 bg-[#E31221] rounded-sm`}
      onClick={onClick}
    >
      {btnText}
    </button>
  );
};

export default MainButton;
