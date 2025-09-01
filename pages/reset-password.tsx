import { validateResetLink } from '@/services/http';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

const ResetPassword = () => {
  const router = useRouter();

  const { token, email } = router.query;

  useEffect(() => {
    if (!router.isReady) return;

    const checkToken = async () => {
      if (!token || !email) {
        router.replace('/');
        return;
      }

      try {
        await validateResetLink(token as string, email as string);
        router.push({
          pathname: '/',
          query: { resetToken: token, email: email },
        });
      } catch (err: any) {
        console.log(err);
        router.push({
          pathname: '/',
          query: { resetPasswordExpired: 'true' },
        });
      }
    };

    checkToken();
  }, [router.isReady, email, token]);

  return <></>;
};

export default ResetPassword;
