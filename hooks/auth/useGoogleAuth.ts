import { handleGoogleAuth } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { AuthModalType } from '@/types/formTypes';
import { useGoogleLogin } from '@react-oauth/google';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useRouter } from 'next/router';
import { Dispatch, SetStateAction } from 'react';

export const useGoogleAuth = (
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>,
) => {
  const router = useRouter();
  const { refetchUser } = useUser();

  const { mutate, isPending } = useMutation({
    mutationFn: handleGoogleAuth,
    onSuccess: () => {
      refetchUser();
      router.push('dashboard');
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 409) {
        setAuthModal('account-exists');
      } else {
        console.log('Google auth failed:', error);
      }
    },
  });

  const googleAuth = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      mutate(tokenResponse.access_token);
    },
    onError: () => console.log('Google login failed'),
  });

  return {
    signInWithGoogle: googleAuth,
    isPending,
  };
};
