import { updateUser } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { ProfileInputs } from '@/types/formTypes';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

export const useEditProfile = () => {
  const { user, isLoading, refetchUser } = useUser();

  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    user?.avatar || null,
  );
  const avatarInputRef = useRef<HTMLInputElement | null>(null);
  const t = useTranslations('profile');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ProfileInputs>({
    mode: 'onChange',
  });

  const { mutate } = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      refetchUser();
      reset();
      setIsEditingName(false);
      setIsEditingPassword(false);
      if (avatarInputRef.current) {
        avatarInputRef.current.value = '';
      }
    },
    onError: (error) => console.log('user update failed:', error),
  });

  const onSubmit = (data: ProfileInputs) => {
    const formData = new FormData();
    if (data.name) formData.append('name', data.name);
    if (data.password) formData.append('password', data.password);
    if (data.password_confirmation)
      formData.append('password_confirmation', data.password_confirmation);
    const file = avatarInputRef.current?.files?.[0];
    if (file) {
      formData.append('avatar', file);
    }

    mutate(formData);
  };

  const handleAvatarChange = () => {
    const file = avatarInputRef.current?.files?.[0];
    if (file) {
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleCancel = () => {
    setIsEditingName(false);
    setIsEditingPassword(false);
    setAvatarPreview(user?.avatar || null);
    if (avatarInputRef.current) {
      avatarInputRef.current.value = '';
    }
    reset();
  };

  return {
    user,
    isLoading,
    register,
    watch,
    handleSubmit,
    handleCancel,
    errors,
    onSubmit,
    avatarPreview,
    avatarInputRef,
    handleAvatarChange,
    isEditingName,
    isEditingPassword,
    setIsEditingName,
    setIsEditingPassword,
    t,
  };
};
