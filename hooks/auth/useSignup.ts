import { signup } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { AuthModalType, SignUpInputs } from '@/types/formTypes';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Dispatch, SetStateAction } from 'react';
import { useForm } from 'react-hook-form';

export const useSignup = (
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>,
) => {
  const { refetchUser } = useUser();
  const t = useTranslations('landing.signup');
  const v = useTranslations('validations');

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm<SignUpInputs>({
    mode: 'onChange',
  });

  const { mutate, isPending } = useMutation({
    mutationFn: signup,
    onSuccess: () => {
      refetchUser();
      setAuthModal('email-sent');
    },
    onError: (error: AxiosError<any>) => {
      console.log('Signup failed');
      if (error.response?.status === 422) {
        setError('email', {
          message: error.response.data.message,
        });
      }
    },
  });

  const onSubmit = (data: SignUpInputs) => {
    mutate(data);
  };

  return { register, handleSubmit, watch, errors, onSubmit, isPending, t, v };
};
