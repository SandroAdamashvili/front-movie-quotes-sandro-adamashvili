import { FC, ReactNode } from 'react';
import Header from './Header';
import Image from 'next/image';
import { useUser } from '@/store/UserContext';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

const PageLayout: FC<{ children: ReactNode }> = (props) => {
  const { user } = useUser();
  const router = useRouter();
  const t = useTranslations('common');

  return (
    <div className='min-h-screen bg-gradient-to-b from-[#181623] via-[#191725] to-[#0D0B14]'>
      <Header isLanding={false} />
      <div className='w-full h-full mt-8 px-17.5 flex flex-row justify-start'>
        <div className='flex flex-col gap-10 w-75 shrink-0'>
          <Link href='/profile'>
            <div className='flex flex-row gap-6'>
              {user && (
                <Image
                  src={user ? `${user?.avatar}` : ''}
                  alt='user image'
                  width={60}
                  height={60}
                  className={`w-15 h-15 rounded-full border-2 ${router.pathname === '/profile' ? 'border-[#E31221]' : 'border-transparent'}`}
                />
              )}
              <div>
                <h5 className='text-2xl leading-[150%]'>{user?.name}</h5>
                <p className='text-[#CED4DA] leading-[150%]'>
                  {t('edit_profile')}
                </p>
              </div>
            </div>
          </Link>
          <Link href='/dashboard'>
            <div className='flex flex-row gap-10.5 items-center px-2.25'>
              <i
                className={`bi bi-house text-3xl ${router.pathname === '/dashboard' && 'text-[#E31221]'}`}
              ></i>
              <p className='text-2xl'>{t('news_feed')}</p>
            </div>
          </Link>
          <Link href='/movies'>
            <div className='flex flex-row gap-10.5 items-center px-2.25'>
              <i
                className={`bi bi-camera-reels text-3xl ${router.pathname === '/movies' && 'text-[#E31221]'}`}
              ></i>
              <p className='text-2xl'>{t('list_of_movies')}</p>
            </div>
          </Link>
        </div>
        {props.children}
      </div>
    </div>
  );
};

export default PageLayout;
