import { GetStaticPropsContext } from 'next';
import Header from '@/components/shared/Header';
import { AuthModalType } from '@/types/formTypes';
import { useEffect, useState } from 'react';
import Slides from '@/components/landing/Slides';
import Modals from '@/components/auth/Modals';
import { loadMessages } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  const [authModal, setAuthModal] = useState<AuthModalType>(null);
  const { isVerified } = useUser();

  useEffect(() => {
    if (isVerified) {
      router.replace('/dashboard');
    }
  }, [router, isVerified]);

  return (
    <div className='flex flex-col items-center min-h-screen bg-gradient-to-b from-[#11101A] via-[#08080D] to-black'>
      <Header setAuthModal={setAuthModal} />
      <Modals authModal={authModal} setAuthModal={setAuthModal} />
      <Slides />
    </div>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const messages = await loadMessages(locale!);
  return { props: { messages } };
}
