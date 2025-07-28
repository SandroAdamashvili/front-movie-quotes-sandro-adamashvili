import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { googleCallback } from '@/services/http';
import { useUser } from '@/store/UserContext';
import Loader from '@/components/shared/Loader';

const GoogleCallback = () => {
  const router = useRouter();
  const { code } = router.query;
  const { refetchUser } = useUser();

  useEffect(() => {
    const authenticate = async () => {
      try {
        await googleCallback(code as string);
        router.replace('/dashboard');
        refetchUser();
      } catch (error: any) {
        if (error.response.status === 409) {
          router.replace('/?error=email_exists');
        }
        console.error('Google login failed:', error);
      }
    };

    if (code && typeof code === 'string') {
      authenticate();
    }
  }, [code]);

  return <Loader />;
};

export default GoogleCallback;
