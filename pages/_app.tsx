import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { UserProvider } from '@/store/UserContext';
import { NextIntlClientProvider } from 'next-intl';
import { useRouter } from 'next/router';
import { configureEcho } from '@laravel/echo-react';
import { api } from '@/services/axios';

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(() => new QueryClient());
  const router = useRouter();

  configureEcho({
    broadcaster: 'pusher',
    key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY,
    cluster: process.env.NEXT_PUBLIC_PUSHER_APP_CLUSTER,
    forceTLS: true,
    authorizer: (channel) => {
      return {
        authorize: (socketId, callback) => {
          api
            .post('/api/broadcasting/auth', {
              socket_id: socketId,
              channel_name: channel.name,
            })

            .then((response) => {
              callback(null, response.data);
            })

            .catch((error) => {
              callback(error, null);
            });
        },
      };
    },
  });

  return (
    <NextIntlClientProvider
      messages={pageProps.messages ?? {}}
      locale={router.locale}
    >
      <QueryClientProvider client={queryClient}>
        <UserProvider>
          <Component {...pageProps} />
        </UserProvider>
      </QueryClientProvider>
    </NextIntlClientProvider>
  );
}
