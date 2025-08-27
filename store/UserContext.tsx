import Loader from '@/components/shared/Loader';
import { QUERY_KEYS } from '@/config/queryKeys';
import { getUser, logout } from '@/services/http';
import { UserContextType } from '@/types/contextTypes';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { createContext, useContext } from 'react';

const UserContext = createContext<UserContextType | null>(null);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const {
    data: user,
    isLoading,
    refetch,
    isFetched,
  } = useQuery({
    queryKey: QUERY_KEYS.user,
    queryFn: getUser,
    retry: false,
    refetchOnMount: false,
    enabled: !queryClient.getQueryData(QUERY_KEYS.user),
  });

  const logoutUser = async (redirect: boolean = true) => {
    await logout();
    queryClient.removeQueries({ queryKey: QUERY_KEYS.user });

    if (redirect) {
      router.replace('/');
    }
  };

  return (
    <UserContext.Provider
      value={{
        user: user || null,
        isLoading,
        isVerified: user?.email_verified_at,
        refetchUser: refetch,
        logoutUser,
        isUserFetched: isFetched,
      }}
    >
      {isLoading && <Loader />}
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used inside UserProvider');
  return context;
};
