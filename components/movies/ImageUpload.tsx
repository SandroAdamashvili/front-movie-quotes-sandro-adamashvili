import { useImageUpload } from '@/hooks/movies/useImageUpload';
import { ImageUploadProps } from '@/types/props';
import Image from 'next/image';
import { FC } from 'react';

const ImageUpload: FC<ImageUploadProps> = ({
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
        className='w-full border border-[#6C757D] rounded-[0.3rem] p-4 flex items-center gap-4 md:gap-17.5 relative'
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {imagePreview ? (
          <>
            <Image
              src={imagePreview}
              alt='image'
              width={433}
              height={147}
              className='object-cover w-44.25 h-27.5 sm:w-108.25 sm:h-36.75'
            />
            <div className='flex flex-col gap-4 items-start lg:items-center'>
              <p className='mb-1 text-[#DDCCAA] text-xs md:text-base font-bold'>
                {t('replace_photo')}
              </p>
              <div className='hidden lg:flex flex-row gap-2 items-center'>
                <i className='bi bi-camera text-2xl pt-1'></i>
                <p className='text-xl text-center'>{t('drag_and_drop')}</p>
              </div>
              <button
                className='text-sm md:text-base px-2.5 py-1.25 sm:py-2.5 bg-[#9747FF66] rounded-xs w-fit'
                type='button'
                onClick={triggerFileInput}
              >
                {t('choose_file')}
              </button>
            </div>
          </>
        ) : (
          <div className='w-full flex flex-row gap-4 items-center justify-between sm:justify-start'>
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
        <p className='absolute left-0 -bottom-5 text-sm text-[#DC3545]'>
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

export default ImageUpload;
