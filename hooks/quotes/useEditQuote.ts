import { useEffect, useRef, useState } from 'react';
import { AddQuoteInputs } from '@/types/formTypes';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { updateQuote, viewQuote } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { useDeleteQuote } from '@/hooks/quotes/useDeleteQuote';
import { QUERY_KEYS } from '@/config/queryKeys';
import { useTranslations } from 'next-intl';

export const useEditQuote = (id: string, onClose: () => void) => {
  const t = useTranslations('modals');
  const v = useTranslations('validations.quote');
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
    mutationFn: (formData: FormData) => updateQuote(id, formData),
    onSuccess: () => {
      console.log('successfully added');
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.justMovie,
      });
      onClose();
    },
    onError: (e) => console.log('failed to add', e),
  });

  const { data: quote } = useQuery({
    queryKey: QUERY_KEYS.quote(id),
    queryFn: () => viewQuote(id),
  });

  useEffect(() => {
    if (quote) {
      setImagePreview(quote.image);
    }
  }, [quote]);

  const [imagePreview, setImagePreview] = useState<string | null>(quote?.image);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const [imageError, setImageError] = useState('');

  const handleImageChange = (file?: File) => {
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
    const selectedFile = file ?? imageInputRef.current?.files?.[0] ?? null;
    if (selectedFile) {
      if (selectedFile?.size > 2 * 1024 * 1024) {
        setImageError(v('smaller_than_2mb'));
      } else if (!ALLOWED_TYPES.includes(selectedFile.type)) {
        setImageError(v('invalid_file_type'));
      } else {
        setImageFile(selectedFile);
        setImagePreview(URL.createObjectURL(selectedFile));
      }
    }
  };

  const onSubmit = (data: AddQuoteInputs) => {
    const formData = new FormData();

    formData.append('text[en]', data.quote_eng);
    formData.append('text[ka]', data.quote_geo);
    formData.append('movie_id', quote.movie_id);

    if (!imageFile) {
      setImageError(v('required_image'));
      return;
    }

    if (imageFile) {
      formData.append('image', imageFile);
    }

    mutate(formData);
  };

  return {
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
  };
};
