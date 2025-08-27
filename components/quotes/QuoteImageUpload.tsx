import { useImageUpload } from '@/hooks/movies/useImageUpload';
import { ImageUploadProps } from '@/types/props';
import Image from 'next/image';
import { FC } from 'react';

const QuoteImageUpload: FC<ImageUploadProps> = ({
  imagePreview,
  handleImageChange,
  imageInputRef,
  imageError,
}) => {
  const { handleDragOver, handleDrop, triggerFileInput, t } = useImageUpload(
    handleImageChange,
    imageInputRef,
  );

  return (
    <>
      <div
        className='w-full relative'
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {imagePreview ? (
          <div className='relative'>
            <Image
              src={imagePreview}
              alt='image'
              width={897}
              height={513}
              className='object-cover w-224.25 h-75 sm:h-128.25'
            />
            <button
              className='flex flex-col gap-2 items-center px-4 pt-4.5 pb-3.5 bg-[#191725]/80 rounded-[0.625rem] absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2'
              onClick={triggerFileInput}
              type='button'
            >
              <i className='bi bi-camera text-xl'></i>
              <p>{t('change_photo')}</p>
            </button>
          </div>
        ) : (
          <div className='flex flex-row gap-4 items-center justify-between sm:justify-start border border-[#6C757D] rounded-[0.3rem] p-4'>
            <div className='flex flex-row gap-3 sm:gap-2 items-center'>
              <i className='bi bi-camera text-2xl pt-1'></i>
              <p className='hidden sm:block text-xl'>{t('drag_and_drop')}</p>
              <p className='sm:hidden'>{t('upload_image')}</p>
            </div>
            <button
              className='p-2.5 bg-[#9747FF66] rounded-xs'
              type='button'
              onClick={triggerFileInput}
            >
              {t('choose_file')}
            </button>
          </div>
        )}
        <p className='absolute -bottom-5 text-sm text-[#DC3545]'>
          {imageError}
        </p>
        <input
          type='file'
          className='hidden'
          ref={imageInputRef}
          accept='image/*'
          onChange={(e) => handleImageChange(e.target.files?.[0])}
        />
      </div>
    </>
  );
};

export default QuoteImageUpload;
