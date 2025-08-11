import { useImageUpload } from '@/hooks/movies/useImageUpload';
import { ImageUploadProps } from '@/types/props';
import Image from 'next/image';
import { FC } from 'react';

const ImageUpload: FC<ImageUploadProps> = ({
  imagePreview,
  handleImageChange,
  imageInputRef,
}) => {
  const { handleDragOver, handleDrop, triggerFileInput } = useImageUpload(
    imagePreview,
    handleImageChange,
    imageInputRef,
  );

  return (
    <>
      <div
        className='w-full border border-[#6C757D] rounded-[0.3rem] p-4 flex items-center gap-17.5'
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
              className='object-cover w-108.25 h-36.75'
            />
            <div className='flex flex-col gap-4 items-center'>
              <p className='mb-1 text-[#DDCCAA] font-bold'>Replace photo</p>
              <div className='flex flex-row gap-2 items-center'>
                <i className='bi bi-camera text-2xl pt-1'></i>
                <p className='text-xl'>Drag & drop your image here or</p>
              </div>
              <button
                className='p-2.5 bg-[#9747FF66] rounded-xs w-fit'
                type='button'
                onClick={triggerFileInput}
              >
                Choose file
              </button>
            </div>
          </>
        ) : (
          <div className='flex flex-row gap-4 items-center'>
            <div className='flex flex-row gap-2 items-center'>
              <i className='bi bi-camera text-2xl pt-1'></i>
              <p className='text-xl'>Drag & drop your image here or</p>
            </div>
            <button
              className='p-2.5 bg-[#9747FF66] rounded-xs'
              type='button'
              onClick={triggerFileInput}
            >
              Choose file
            </button>
          </div>
        )}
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
