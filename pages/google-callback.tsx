import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { googleCallback } from '@/services/http';
import Loader from '@/components/shared/Loader';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/config/queryKeys';

const GoogleCallback = () => {
  const router = useRouter();
  const { code } = router.query;
  const queryClient = useQueryClient();

  useEffect(() => {
    const authenticate = async () => {
      try {
        await googleCallback(code as string);
        await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.user });
        router.replace('/dashboard');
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
