import { FC } from 'react';
import QuoteTextInput from './QuoteTextInput';
import MainButton from '../shared/MainButton';
import Image from 'next/image';
import QuoteImageUpload from './QuoteImageUpload';
import { useEditQuote } from '@/hooks/quotes/useEditQuote';

const EditQuoteModal: FC<{
  onClose: () => void;
  id: string;
}> = (props) => {
  const {
    user,
    quote,
    handleDeleteQuote,
    register,
    errors,
    handleSubmit,
    imagePreview,
    imageInputRef,
    imageError,
    handleImageChange,
    onSubmit,
    t,
    v,
  } = useEditQuote(props.id, props.onClose);

  return (
    quote && (
      <>
        <div
          className='fixed inset-0 bg-black/50 z-30'
          onClick={props.onClose}
        />
        <div className='fixed flex justify-center items-start z-40 left-1/2 top-0 lg:top-auto -translate-x-1/2 overflow-y-auto max-h-screen hide-scroll'>
          <div className='w-screen min-h-screen h-full lg:h-fit lg:min-h-0 lg:w-240 bg-[#11101A] rounded-xl py-8 lg:mb-40 animate-fade-up animate-once animate-duration-300'>
            <div className='flex flex-row justify-between items-center px-8 mb-6'>
              <button
                className='flex flex-row gap-2 items-center'
                onClick={() => {
                  handleDeleteQuote(props.id);
                  props.onClose();
                }}
              >
                <i className='bi bi-trash3 text-xl'></i>
                <p className='hidden md:block'>{t('delete')}</p>
              </button>
              <h1 className='text-xl md:text-2xl font-medium'>
                {t('edit_quote')}
              </h1>
              <button onClick={props.onClose}>
                <i className='bi bi-x text-[2rem] text-[#CED4DA]'></i>
              </button>
            </div>
            <div className='w-full border-t border-[#EFEFEF33] mb-7.5' />
            <div className='px-8'>
              <div className='flex flex-row gap-4 items-center text-xl mb-7'>
                <Image
                  src={user?.avatar || ''}
                  alt='user avatar'
                  width={60}
                  height={60}
                  className='rounded-full w-10 h-10 md:w-15 md:h-15'
                />
                <p>{user?.name}</p>
              </div>
              <form className='mt-7.5' onSubmit={handleSubmit(onSubmit)}>
                <QuoteTextInput
                  placeholder='"Quote in English."'
                  lang='Eng'
                  errorName={errors.quote_eng}
                  value={quote?.text.en}
                  {...register('quote_eng', {
                    required: v('required_quote_eng'),
                    pattern: {
                      value:
                        /^[A-Za-z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                      message: v('english_letters_only'),
                    },
                  })}
                />
                <QuoteTextInput
                  placeholder='“ციტატა ქართულ ენაზე”'
                  lang='ქარ'
                  errorName={errors.quote_geo}
                  value={quote?.text.ka}
                  {...register('quote_geo', {
                    required: v('required_quote_geo'),
                    pattern: {
                      value:
                        /^[\u10A0-\u10FF0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                      message: v('georgian_letters_only'),
                    },
                  })}
                />
                <div className='mt-5.5'>
                  <QuoteImageUpload
                    handleImageChange={handleImageChange}
                    imageInputRef={imageInputRef}
                    imagePreview={imagePreview}
                    imageError={imageError}
                  />
                </div>

                <div className='mt-15'>
                  <MainButton btnText={t('save_changes')} />
                </div>
              </form>
            </div>
          </div>
        </div>
      </>
    )
  );
};

export default EditQuoteModal;
