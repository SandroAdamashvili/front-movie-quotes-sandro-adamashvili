import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { verifyEmail } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { AxiosError } from 'axios';
import { QUERY_KEYS } from '@/config/queryKeys';

const VerifyEmail = () => {
  const router = useRouter();
  const { logoutUser } = useUser();

  const { id, hash, expires, signature } = router.query;

  const query = useQuery({
    queryKey: QUERY_KEYS.verifyEmail(id as string, hash as string),
    queryFn: () => {
      if (
        typeof id !== 'string' ||
        typeof hash !== 'string' ||
        typeof expires !== 'string' ||
        typeof signature !== 'string'
      ) {
        return Promise.reject(new Error('Missing verification parameters'));
      }

      return verifyEmail(id, hash, expires, signature);
    },
    enabled: !!id && !!hash && !!expires && !!signature,
    retry: false,
    throwOnError: false,
  });

  useEffect(() => {
    if (query.isSuccess) {
      router.push({
        pathname: '/',
        query: { verificationSuccess: 'true' },
      });
    } else if (
      query.isError &&
      (query.error as AxiosError)?.response?.status === 403
    ) {
      router.push({
        pathname: '/',
        query: { verificationExpired: 'true' },
      });
    } else if (query.isError) {
      router.push({
        pathname: '/',
        query: { verificationError: 'true' },
      });
    }
    if (query.isSuccess) {
      logoutUser();
    }
  }, [query.isFetched, query.isSuccess, query.isError]);

  return null;
};

export default VerifyEmail;
