import Image from 'next/image';
import { FC } from 'react';
import TextInput from './TextInput';
import GenresDropdown from './GenresDropdown';
import MainButton from '../shared/MainButton';
import ImageUpload from './ImageUpload';
import { useEditMovie } from '@/hooks/movies/useEditMovie';

const EditMovieModal: FC<{
  onClose: () => void;
  movie: any;
}> = ({ onClose, movie }) => {
  const {
    user,
    setValue,
    register,
    control,
    errors,
    handleSubmit,
    imagePreview,
    handleImageChange,
    onSubmit,
    imageInputRef,
  } = useEditMovie(onClose, movie);

  return (
    <>
      <div className='fixed inset-0 bg-black/20 z-30' onClick={onClose} />
      <div className='fixed z-40 left-1/2 top-0 lg:top-auto -translate-x-1/2 overflow-y-auto max-h-screen hide-scroll'>
        <div className='w-screen lg:w-240 min-h-screen h-full lg:h-fit lg:min-h-0 bg-[#11101A] py-9 rounded-xl mb-0 lg:mb-40 animate-fade-up animate-once animate-duration-300'>
          <i
            className='bi bi-x absolute right-9 top-9 text-[2rem]'
            onClick={onClose}
          ></i>
          <h1 className='text-center text-2xl font-medium mb-6'>Edit Movie</h1>
          <div className='border-t border-[#EFEFEF33] w-full' />
          <div className='px-9 mt-7.5'>
            <div className='flex flex-row gap-4 items-center text-xl mb-7'>
              <Image
                src={user?.avatar || ''}
                alt='user avatar'
                width={60}
                height={60}
                className='rounded-full w-10 h-10 md:w-15 md:h-15 object-cover'
              />
              <p>{user?.name}</p>
            </div>
            <form
              className='flex flex-col gap-6'
              onSubmit={handleSubmit(onSubmit)}
            >
              <TextInput
                placeholder='Movie name'
                label='Movie name:'
                lang='Eng'
                errorName={errors.name_eng}
                inputName='name_eng'
                control={control}
                value={movie.title.en}
                {...register('name_eng', {
                  required: 'Name in English is required',
                  pattern: {
                    value:
                      /^[A-Za-z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: 'Please enter only English letters',
                  },
                })}
              />
              <TextInput
                placeholder='ფილმის სახელი'
                label='ფილმის სახელი:'
                lang='ქარ'
                errorName={errors.name_geo}
                inputName='name_geo'
                control={control}
                value={movie.title.ka}
                {...register('name_geo', {
                  required: 'Name in Georgian is required',
                  pattern: {
                    value:
                      /^[\u10A0-\u10FF0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: 'Please enter only Georgian letters',
                  },
                })}
              />
              <GenresDropdown setValue={setValue} control={control} />
              <TextInput
                placeholder='წელი/Year'
                label='წელი/Year:'
                inputName='release_year'
                control={control}
                errorName={errors.release_year}
                value={`${movie.release_year}`}
                {...register('release_year', {
                  required: 'Year is required',
                  pattern: {
                    value: /^\d{4}$/,
                    message: 'Please enter valid year',
                  },
                })}
              />
              <TextInput
                placeholder='Director'
                label='Director:'
                lang='Eng'
                errorName={errors.director_eng}
                inputName='director_eng'
                control={control}
                value={movie.director.en}
                {...register('director_eng', {
                  required: 'Director in English is required',
                  pattern: {
                    value:
                      /^[A-Za-z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: 'Please enter only English letters',
                  },
                })}
              />
              <TextInput
                placeholder='რეჟისორი'
                label='რეჟისორი:'
                lang='ქარ'
                errorName={errors.director_geo}
                inputName='director_geo'
                control={control}
                value={movie.director.ka}
                {...register('director_geo', {
                  required: 'Director in Georgian is required',
                  pattern: {
                    value:
                      /^[\u10A0-\u10FF0-9\s!@#$%^&*()_+\-=\[\]{};':"„\\|,.<>\/?`~]*$/,
                    message: 'Please enter only Georgian letters',
                  },
                })}
              />
              <TextInput
                placeholder='Movie description'
                label='description:'
                lang='Eng'
                isTextarea={true}
                errorName={errors.description_eng}
                inputName='description_eng'
                control={control}
                value={movie.description.en}
                {...register('description_eng', {
                  required: 'Description in English is required',
                  pattern: {
                    value:
                      /^[A-Za-z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: 'Please enter only English letters',
                  },
                })}
              />
              <TextInput
                placeholder='ფილმის აღწერა'
                label='ფილმის აღწერა:'
                lang='ქარ'
                isTextarea={true}
                errorName={errors.description_geo}
                inputName='description_geo'
                control={control}
                value={movie.description.ka}
                {...register('description_geo', {
                  required: 'Description in Georgian is required',
                  pattern: {
                    value:
                      /^[\u10A0-\u10FF0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: 'Please enter only Georgian letters',
                  },
                })}
              />
              <ImageUpload
                imagePreview={imagePreview}
                imageInputRef={imageInputRef}
                handleImageChange={handleImageChange}
              />
              <MainButton btnText='Save changes' />
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditMovieModal;
