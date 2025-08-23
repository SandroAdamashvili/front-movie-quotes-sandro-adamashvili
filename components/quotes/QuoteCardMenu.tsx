import { useDeleteQuote } from '@/hooks/quotes/useDeleteQuote';
import { QuoteModal } from '@/types/props';
import { Dispatch, FC, SetStateAction } from 'react';

const QuoteCardMenu: FC<{
  id: string;
  setQuoteModal: Dispatch<SetStateAction<QuoteModal>>;
}> = (props) => {
  const { handleDeleteQuote } = useDeleteQuote();

  const handleOpenModal = (modal: 'view' | 'edit' | null) => {
    props.setQuoteModal({ modal: modal, id: props.id });
  };

  return (
    <div className='absolute bottom-10 top-auto right-0 left-auto md:top-8 md:bottom-auto 2xl:left-0 2xl:right-auto w-62 px-10 py-8 bg-[#24222F] rounded-[0.625rem] flex flex-col gap-8'>
      <button
        className='flex flex-row gap-4 items-center'
        onClick={() => handleOpenModal('view')}
      >
        <i className='bi bi-eye text-xl pt-0.5'></i>
        <p>View Quote</p>
      </button>
      <button
        className='flex flex-row gap-4 items-center'
        onClick={() => handleOpenModal('edit')}
      >
        <i className='bi bi-pencil text-xl pt-0.5'></i>
        <p>Edit</p>
      </button>
      <button
        className='flex flex-row gap-4 items-center'
        onClick={() => handleDeleteQuote(props.id)}
      >
        <i className='bi bi-trash3 text-xl pt-0.5'></i>
        <p>Delete</p>
      </button>
    </div>
  );
};

export default QuoteCardMenu;
