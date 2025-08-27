import { updateUser } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { ProfileInputs } from '@/types/formTypes';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Slide, toast } from 'react-toastify';
import { useRouter } from 'next/router';

export const useEditProfile = () => {
  const router = useRouter();

  const { user, isLoading, refetchUser } = useUser();
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    user?.avatar || null,
  );
  const avatarInputRef = useRef<HTMLInputElement | null>(null);
  const [avatarError, setAvatarError] = useState('');
  const t = useTranslations('profile');
  const v = useTranslations('validations.profile');

  const {
    register,
    handleSubmit,
    reset,
    control,
    trigger,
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
      toast.success('Changes updated succsessfully', {
        position: 'top-center',
        autoClose: 3000,
        hideProgressBar: true,
        pauseOnHover: false,
        draggable: true,
        progress: undefined,
        transition: Slide,
        style: {
          color: '#0F5132',
          backgroundColor: '#BADBCC',
          height: '60px',
          padding: '0px 18px',
          fontSize: '16px',
          width: '400px',
          textWrap: 'nowrap',
          marginTop: '125px',
        },
      });
    },
    onError: (error) => console.log('user update failed:', error),
  });

  const handleAvatarChange = () => {
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
    const file = avatarInputRef.current?.files?.[0];
    if (file) {
      if (file?.size > 2 * 1024 * 1024) {
        setAvatarError(v('smaller_than_2mb'));
      } else if (!ALLOWED_TYPES.includes(file.type)) {
        setAvatarError(v('invalid_file_type'));
      } else {
        setAvatarPreview(URL.createObjectURL(file));
      }
    }
  };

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
    router,
    user,
    isLoading,
    register,
    control,
    handleSubmit,
    handleCancel,
    errors,
    trigger,
    onSubmit,
    avatarPreview,
    avatarInputRef,
    avatarError,
    handleAvatarChange,
    isEditingName,
    isEditingPassword,
    setIsEditingName,
    setIsEditingPassword,
    confirmModalOpen,
    setConfirmModalOpen,
    t,
  };
};
