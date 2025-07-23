import Header from '@/components/shared/Header';
import { AuthModalType } from '@/types/formTypes';
import { useState } from 'react';
import Slides from '@/components/landing/Slides';
import Modals from '@/components/auth/Modals';

export default function Home() {
  const [authModal, setAuthModal] = useState<AuthModalType>(null);

  return (
    <div className='flex flex-col items-center min-h-screen bg-gradient-to-b from-[#11101A] via-[#08080D] to-black'>
      <Header setAuthModal={setAuthModal} />
      <Modals authModal={authModal} setAuthModal={setAuthModal} />
      <Slides />
    </div>
  );
}
