import { Dispatch, SetStateAction, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useUser } from '@/store/UserContext';
import { useResendEmail } from '@/hooks/auth/useResendEmail';
import { AuthModalType } from '@/types/formTypes';

export const useAuthModal = (
  authModal: AuthModalType,
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>,
) => {
  const router = useRouter();
  const { user } = useUser();
  const { mutate: resendEmail } = useResendEmail();

  useEffect(() => {
    const {
      verificationSuccess,
      verificationExpired,
      verificationError,
      resetPasswordExpired,
      resetToken,
      email,
      error,
    } = router.query;

    if (verificationSuccess === 'true') {
      setAuthModal('verification-success');
    } else if (verificationExpired === 'true') {
      setAuthModal('verification-expired');
    } else if (verificationError === 'true') {
      setAuthModal('verification-failed');
    } else if (resetToken && email) {
      setAuthModal('reset-password');
    } else if (error === 'email_exists') {
      setAuthModal('account-exists');
    } else if (resetPasswordExpired === 'true') {
      setAuthModal('reset-password-expired');
    }

    if (Object.keys(router.query).length > 0) {
      router.replace('/', undefined, { shallow: true });
    }
  }, [router.query]);

  const handleResendEmail = () => {
    resendEmail(undefined, {
      onSuccess: () => setAuthModal('email-sent'),
      onError: () => setAuthModal('verification-failed'),
    });
  };

  return {
    authModal,
    setAuthModal,
    user,
    handleResendEmail,
  };
};
