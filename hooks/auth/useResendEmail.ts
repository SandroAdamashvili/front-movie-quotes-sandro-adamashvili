import { useMutation } from '@tanstack/react-query';
import { resendEmail } from '@/services/http';

export const useResendEmail = () => {
  return useMutation({
    mutationFn: resendEmail,
  });
};
