import { useRouter } from 'next/router';
import { useEffect } from 'react';

const ResetPassword = () => {
  const router = useRouter();

  const { token, email } = router.query;

  useEffect(() => {
    if (!router.isReady) return;

    if (token && email) {
      router.push({
        pathname: '/',
        query: { resetToken: token, email: email },
      });
    } else {
      router.push('/');
    }
  }, [router.isReady, email, token]);

  return <></>;
};

export default ResetPassword;
