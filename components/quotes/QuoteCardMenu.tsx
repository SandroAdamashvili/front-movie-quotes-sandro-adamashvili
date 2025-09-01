import { useDeleteQuote } from '@/hooks/quotes/useDeleteQuote';
import { QuoteCardMenuProps } from '@/types/props';
import { useTranslations } from 'next-intl';
import { FC } from 'react';

const QuoteCardMenu: FC<QuoteCardMenuProps> = (props) => {
  const t = useTranslations('movie-detail');
  const { handleDeleteQuote } = useDeleteQuote();

  const handleOpenModal = (modal: 'view' | 'edit' | null) => {
    props.setQuoteModal({ modal: modal, id: props.id });
  };

  return (
    <>
      <div
        className='fixed inset-0 bg-transparent z-40'
        onClick={props.onClose}
      />
      <div className='absolute bottom-10 top-auto right-0 left-auto md:top-8 md:bottom-auto 2xl:left-0 2xl:right-auto w-62 px-10 py-8 bg-[#24222F] rounded-[0.625rem] flex flex-col gap-8 z-50'>
        <button
          className='flex flex-row gap-4 items-center'
          onClick={() => handleOpenModal('view')}
        >
          <i className='bi bi-eye text-xl pt-0.5'></i>
          <p>{t('view_quote')}</p>
        </button>
        <button
          className='flex flex-row gap-4 items-center'
          onClick={() => handleOpenModal('edit')}
        >
          <i className='bi bi-pencil text-xl pt-0.5'></i>
          <p>{t('edit')}</p>
        </button>
        <button
          className='flex flex-row gap-4 items-center'
          onClick={() => handleDeleteQuote(props.id)}
        >
          <i className='bi bi-trash3 text-xl pt-0.5'></i>
          <p>{t('delete')}</p>
        </button>
      </div>
    </>
  );
};

export default QuoteCardMenu;
