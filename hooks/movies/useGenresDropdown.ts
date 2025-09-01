import { QUERY_KEYS } from '@/config/queryKeys';
import { getGenres } from '@/services/http';
import { useQuery } from '@tanstack/react-query';
import { Control, UseFormSetValue, useWatch } from 'react-hook-form';

export const useGenresDropdown = (
  setValue: UseFormSetValue<any>,
  control: Control<any>,
) => {
  const { data: genres } = useQuery({
    queryKey: QUERY_KEYS.genres,
    queryFn: getGenres,
  });

  const genresSelected = useWatch({ control, name: 'genres' }) || [];

  const dropdownOpen = useWatch({ control, name: 'dropdownOpen' });

  const selectGenre = (genre: string) => {
    if (!genresSelected.includes(genre)) {
      setValue('genres', [...genresSelected, genre], {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  const removeGenre = (genre: string) => {
    setValue(
      'genres',
      genresSelected.filter((item: string) => item !== genre),
      {
        shouldValidate: true,
        shouldDirty: true,
      },
    );
  };

  return { genres, genresSelected, dropdownOpen, selectGenre, removeGenre };
};
