import MainButton from '@/components/shared/MainButton';
import { FC } from 'react';
import Ghost from '@/public/assets/ghost.svg';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useUser } from '@/store/UserContext';

const Custom404: FC = () => {
  const router = useRouter();
  const { user } = useUser();

  const handleGoBack = () => {
    if (user) {
      router.push('/dashboard');
    } else {
      router.push('/');
    }
  };

  return (
    <div className='flex flex-col items-center justify-center h-screen text-center px-16'>
      <Image src={Ghost} alt='Ghost' className='mb-7' />
      <h1 className='text-2xl sm:text-5xl font-bold mb-4'>Whoops!</h1>
      <p className='mb-8 sm:mb-12 sm:text-2xl'>
        We can&apos;t see the page you are looking for
      </p>
      <span>
        <MainButton btnText='Return home' onClick={handleGoBack} />
      </span>
    </div>
  );
};

export default Custom404;
