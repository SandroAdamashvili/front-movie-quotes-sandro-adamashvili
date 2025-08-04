import { forgotPassword } from '@/services/http';
import { AuthModalType } from '@/types/formTypes';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Dispatch, SetStateAction } from 'react';
import { useForm } from 'react-hook-form';

export const useForgotPassword = (
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>,
) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<{ email: string }>({
    mode: 'onChange',
  });
  const t = useTranslations('landing.forgot_password');
  const v = useTranslations('validations');

  const { mutate, isPending } = useMutation({
    mutationFn: forgotPassword,
    onSuccess: () => {
      console.log('success');
      setAuthModal('password-recover-email');
    },
    onError: (error: AxiosError<any>) => {
      if (error.response?.status === 422) {
        setError('email', {
          message: error.response.data.message,
        });
      } else {
        console.log('forgot password email failed');
        setAuthModal('password-reset-failed');
      }
    },
  });

  const onSubmit = (data: { email: string }) => {
    mutate(data);
  };

  return { register, handleSubmit, errors, onSubmit, isPending, t, v };
};
