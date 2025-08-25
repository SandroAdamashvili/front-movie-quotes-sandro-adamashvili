import { useRef, useState } from 'react';
import { useUser } from '@/store/UserContext';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addQuote } from '@/services/http';
import { AddQuoteInputs } from '@/types/formTypes';
import { QUERY_KEYS } from '@/config/queryKeys';
import { useTranslations } from 'next-intl';

export const useAddQuote = (onClose: () => void, id?: string) => {
  const t = useTranslations('modals');
  const v = useTranslations('validations.quote');
  const { user } = useUser();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const queryClient = useQueryClient();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<AddQuoteInputs>({
    mode: 'onChange',
  });

  const { mutate } = useMutation({
    mutationFn: addQuote,
    onSuccess: () => {
      console.log('successfully added');
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.justMovie,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.justQuotes,
      });
      onClose();
    },
    onError: (e) => console.log('failed to add', e),
  });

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
    if (id) {
      formData.append('movie_id', id);
    }

    if (imageFile) {
      formData.append('image', imageFile);
    }

    if (id) {
      mutate(formData);
    }
  };

  return {
    user,
    imagePreview,
    imageInputRef,
    register,
    errors,
    handleSubmit,
    handleImageChange,
    onSubmit,
    t,
    v,
  };
};
