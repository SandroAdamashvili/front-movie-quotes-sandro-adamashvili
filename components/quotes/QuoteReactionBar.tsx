import { FC } from 'react';

const QuoteReactionBar: FC = () => {
  return (
    <div className='flex flex-row gap-8 items-center'>
      <div className='flex flex-row gap-4 items-center'>
        <p className='text-xl'>3</p>
        <i className='bi bi-chat-square text-[2rem] pt-2'></i>
      </div>
      <div className='flex flex-row gap-4 items-center'>
        <p className='text-xl'>10</p>
        <i className='bi bi-heart text-[2rem] pt-2'></i>
      </div>
    </div>
  );
};

export default QuoteReactionBar;
