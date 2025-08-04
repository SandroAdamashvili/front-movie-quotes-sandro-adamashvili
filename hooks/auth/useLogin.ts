import { login } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { LogInInputs } from '@/types/formTypes';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';

export const useLogin = () => {
  const router = useRouter();
  const { refetchUser } = useUser();
  const t = useTranslations('landing.login');
  const v = useTranslations('validations');

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LogInInputs>({
    mode: 'onChange',
  });

  const { mutate, isPending } = useMutation({
    mutationFn: login,
    onSuccess: () => {
      refetchUser();
      router.push('/dashboard');
    },
    onError: (error: AxiosError<any>) => {
      console.log('login failed');
      if (error.response?.status === 422) {
        setError('email', {
          message: error.response.data.message,
        });
      }
    },
  });

  const onSubmit = (data: LogInInputs) => {
    mutate(data);
  };

  return { register, handleSubmit, errors, onSubmit, isPending, t, v };
};
