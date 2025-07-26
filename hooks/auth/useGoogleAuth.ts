import { googleRedirect } from '@/services/http';

export const useGoogleAuth = () => {
  const signInWithGoogle = async () => {
    try {
      const url = await googleRedirect();
      window.location.href = url;
    } catch (e) {
      console.error('Google redirect failed', e);
    }
  };

  return {
    signInWithGoogle,
  };
};
