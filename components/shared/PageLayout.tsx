import { FC, useEffect, useState } from 'react';
import Header from './Header';
import Image from 'next/image';
import { useUser } from '@/store/UserContext';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { PageLayoutProps } from '@/types/props';

const PageLayout: FC<PageLayoutProps> = (props) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logoutUser, isVerified, isUserFetched } = useUser();
  const router = useRouter();
  const t = useTranslations('common');

  useEffect(() => {
    if (isUserFetched && !isVerified) {
      router.replace('/403');
    }
  }, [router, isVerified, isUserFetched]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className='min-h-screen bg-gradient-to-b from-[#181623] via-[#191725] to-[#0D0B14]'>
      <Header
        isLanding={false}
        openMenu={() => setMenuOpen(true)}
        searchOpen={props.searchOpen}
        setSearchOpen={props.setSearchOpen}
        searchValue={props.searchValue}
        setSearchValue={props.setSearchValue}
      />
      <div className='w-full h-full mt-0 lg:mt-8 px-0 lg:px-17.5 flex flex-row justify-start'>
        {menuOpen && (
          <div
            className='lg:hidden fixed inset-0 bg-black/20 z-20'
            onClick={closeMenu}
          />
        )}
        <div
          className={`fixed left-0 top-0 lg:static ${menuOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-10 w-95.5 px-11.25 lg:px-0 py-10 lg:py-0 h-164.5 bg-[#11101A] rounded-r-xl lg:bg-transparent lg:w-75 shrink-0 z-30 lg:z-20`}
        >
          <Link href='/profile' onClick={closeMenu}>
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
          <Link href='/dashboard' onClick={closeMenu}>
            <div className='flex flex-row gap-10.5 items-center px-2.25'>
              <i
                className={`bi bi-house text-3xl ${router.pathname === '/dashboard' && 'text-[#E31221]'}`}
              ></i>
              <p className='text-2xl'>{t('news_feed')}</p>
            </div>
          </Link>
          <Link href='/movies' onClick={closeMenu}>
            <div className='flex flex-row gap-10.5 items-center px-2.25'>
              <i
                className={`bi bi-camera-reels text-3xl ${router.pathname === '/movies' && 'text-[#E31221]'}`}
              ></i>
              <p className='text-2xl'>{t('list_of_movies')}</p>
            </div>
          </Link>
          {user && (
            <button
              className='lg:hidden mt-auto leading-[150%] py-1.75 px-3.75 border border-white rounded-sm'
              onClick={() => logoutUser()}
            >
              {t('logout')}
            </button>
          )}
        </div>
        {props.children}
      </div>
    </div>
  );
};

export default PageLayout;
