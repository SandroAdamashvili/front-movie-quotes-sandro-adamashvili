import { useUser } from '@/store/UserContext';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AddMovieInputs } from '@/types/formTypes';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addMovie } from '@/services/http';
import { QUERY_KEYS } from '@/config/queryKeys';
import { useTranslations } from 'next-intl';

export const useAddMovie = (onClose: () => void) => {
  const t = useTranslations('modals');
  const v = useTranslations('validations.movie');
  const { user } = useUser();
  const queryClient = useQueryClient();
  const {
    setValue,
    register,
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<AddMovieInputs>({
    mode: 'onChange',
    defaultValues: {
      genres: [],
    },
  });

  useEffect(() => {
    register('genres', {
      validate: (value: string[]) =>
        (value && value.length > 0) || v('required_genres'),
    });
  }, [register, v]);

  const { mutate } = useMutation({
    mutationFn: addMovie,
    onSuccess: () => {
      console.log('successfully added');
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.justMovies,
      });
      onClose();
    },
    onError: (e) => console.log('failed to add', e),
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const [imageError, setImageError] = useState('');

  const handleImageChange = (file?: File) => {
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
    const selectedFile = file ?? imageInputRef.current?.files?.[0] ?? null;

    if (!selectedFile) return;

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }

    if (selectedFile?.size > 2 * 1024 * 1024) {
      setImageError(v('smaller_than_2mb'));
      setImageFile(null);
      setImagePreview(null);
      return;
    }
    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setImageError(v('invalid_file_type'));
      setImageFile(null);
      setImagePreview(null);
      return;
    }

    setImageError('');
    setImageFile(selectedFile);
    setImagePreview(URL.createObjectURL(selectedFile));
  };

  const onSubmit = (data: AddMovieInputs) => {
    const formData = new FormData();

    formData.append('title[en]', data.name_eng);
    formData.append('title[ka]', data.name_geo);
    formData.append('release_year', data.release_year);
    formData.append('description[en]', data.description_eng);
    formData.append('description[ka]', data.description_geo);
    formData.append('director[en]', data.director_eng);
    formData.append('director[ka]', data.director_geo);

    data.genres.forEach((genre) => {
      formData.append('genres[]', genre);
    });

    if (!imageFile) {
      setImageError(v('required_image'));
      return;
    }

    if (imageFile) {
      formData.append('poster', imageFile);
    }

    mutate(formData);
  };

  return {
    user,
    setValue,
    register,
    control,
    errors,
    handleSubmit,
    imagePreview,
    imageError,
    handleImageChange,
    onSubmit,
    imageInputRef,
    t,
    v,
  };
};
