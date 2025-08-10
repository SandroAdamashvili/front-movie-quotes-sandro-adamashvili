import { RefObject, useCallback } from 'react';

export const useMovieImageUpload = (
  imagePreview: string | null,
  // eslint-disable-next-line @/no-unused-vars
  handleImageChange: (file?: File) => void,
  imageInputRef: RefObject<HTMLInputElement | null>,
) => {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();

      const file = e.dataTransfer.files?.[0];
      if (file && file.type.startsWith('image/')) {
        handleImageChange(file);
      }
    },
    [handleImageChange],
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const triggerFileInput = () => {
    imageInputRef.current?.click();
  };

  return { handleDrop, handleDragOver, triggerFileInput };
};
