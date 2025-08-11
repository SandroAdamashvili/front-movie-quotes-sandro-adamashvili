import { FC, useEffect, useRef, useState } from 'react';
import QuoteTextInput from './QuoteTextInput';
import MainButton from '../shared/MainButton';
import { AddQuoteInputs } from '@/types/formTypes';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { updateQuote, viewQuote } from '@/services/http';
import { useUser } from '@/store/UserContext';
import Image from 'next/image';
import { useDeleteQuote } from '@/hooks/quotes/useDeleteQuote';
import QuoteImageUpload from './QuoteImageUpload';

const EditQuoteModal: FC<{
  onClose: () => void;
  id: string;
}> = (props) => {
  const { user } = useUser();
  const { handleDeleteQuote } = useDeleteQuote();
  const queryClient = useQueryClient();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<AddQuoteInputs>({
    mode: 'onChange',
  });

  const { mutate } = useMutation({
    mutationFn: (formData: FormData) =>
      updateQuote(props.id as string, formData),
    onSuccess: () => {
      console.log('successfully added');
      queryClient.invalidateQueries({
        queryKey: ['movie'],
      });
      props.onClose();
    },
    onError: (e) => console.log('failed to add', e),
  });

  const { data: quote } = useQuery({
    queryKey: ['quote', props.id],
    queryFn: () => viewQuote(props.id),
  });

  useEffect(() => {
    if (quote) {
      setImagePreview(quote.image);
    }
  }, [quote]);

  const [imagePreview, setImagePreview] = useState<string | null>(quote?.image);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  const handleImageChange = (file?: File) => {
    const selectedFile = file ?? imageInputRef.current?.files?.[0] ?? null;
    if (selectedFile) {
      setImageFile(selectedFile);
      setImagePreview(URL.createObjectURL(selectedFile));
    }
  };

  const onSubmit = (data: AddQuoteInputs) => {
    const formData = new FormData();

    formData.append('text[en]', data.quote_eng);
    formData.append('text[ka]', data.quote_geo);
    formData.append('movie_id', quote.movie_id);

    if (imageFile) {
      formData.append('image', imageFile);
    }

    mutate(formData);
  };

  return (
    <>
      <div className='fixed inset-0 bg-black/50 z-30' onClick={props.onClose} />
      <div className='fixed flex justify-center items-start z-40 left-1/2 -translate-x-1/2 overflow-y-auto max-h-screen'>
        <div className='w-240 bg-[#11101A] rounded-xl py-8 mb-40 animate-fade-up animate-once animate-duration-300'>
          <div className='flex flex-row justify-between items-center px-8 mb-6'>
            <button
              className='flex flex-row gap-2 items-center'
              onClick={() => {
                handleDeleteQuote(props.id);
                props.onClose();
              }}
            >
              <i className='bi bi-trash3 text-xl'></i>
              <p>Delete</p>
            </button>
            <h1 className='text-2xl font-medium'>Edit Quote</h1>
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
                className='rounded-full'
              />
              <p>{user?.name}</p>
            </div>
            <form className='mt-7.5' onSubmit={handleSubmit(onSubmit)}>
              <QuoteTextInput
                placeholder='"Quote in English."'
                lang='Eng'
                errorName={errors.quote_eng}
                {...register('quote_eng', {
                  required: 'Quote in English is required',
                  pattern: {
                    value:
                      /^[A-Za-z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: 'Please enter only English letters',
                  },
                })}
              />
              <QuoteTextInput
                placeholder='“ციტატა ქართულ ენაზე”'
                lang='ქარ'
                errorName={errors.quote_geo}
                {...register('quote_geo', {
                  required: 'Quote in Georgian is required',
                  pattern: {
                    value:
                      /^[\u10A0-\u10FF0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]*$/,
                    message: 'Please enter only Georgian letters',
                  },
                })}
              />
              <div className='mt-5.5'>
                <QuoteImageUpload
                  handleImageChange={handleImageChange}
                  imageInputRef={imageInputRef}
                  imagePreview={imagePreview}
                />
              </div>

              <div className='mt-15'>
                <MainButton btnText='Save changes' />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditQuoteModal;
