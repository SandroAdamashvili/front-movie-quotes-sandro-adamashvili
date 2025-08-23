import { resetPassword } from '@/services/http';
import { AuthModalType } from '@/types/formTypes';
import { useMutation } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/router';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

export const useResetPassword = (
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>,
) => {
  const router = useRouter();

  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);

  const t = useTranslations('landing.reset_password');
  const v = useTranslations('validations');

  useEffect(() => {
    if (!router.isReady) return;

    const resetToken = router.query.resetToken;
    const emailParam = router.query.email;

    if (typeof resetToken === 'string' && typeof emailParam === 'string') {
      setToken(resetToken);
      setEmail(emailParam);

      router.replace('/', undefined, { shallow: true });
    }
  }, [router.isReady, router.query]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<{ password: string; password_confirmation: string }>({
    mode: 'onChange',
  });

  const passwordValue = useWatch({ control, name: 'password' });

  const { mutate, isPending } = useMutation({
    mutationFn: resetPassword,
    onSuccess: () => {
      console.log('success');
      setAuthModal('password-reset-success');
    },
    onError: () => {
      console.log('reset password email failed');
      setAuthModal('password-reset-failed');
    },
  });

  const onSubmit = (data: {
    password: string;
    password_confirmation: string;
  }) => {
    if (!token || !email) return;

    mutate({
      token: token,
      email: email,
      ...data,
    });
  };

  return {
    register,
    handleSubmit,
    errors,
    passwordValue,
    onSubmit,
    isPending,
    t,
    v,
  };
};
