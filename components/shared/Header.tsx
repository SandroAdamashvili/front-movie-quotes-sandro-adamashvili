import { FC, useState } from 'react';
import { useUser } from '@/store/UserContext';
import Loader from './Loader';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/router';
import QuoteNotifications from '../quotes/QuoteNotifications';
import { HeaderProps } from '@/types/props';
import DashboardSearch from '../dashboard/DashboardSearch';

const Header: FC<HeaderProps> = ({
  setAuthModal,
  isLanding = true,
  openMenu,
  searchOpen,
  setSearchOpen,
  searchValue,
  setSearchValue,
}) => {
  const { user, isVerified, logoutUser, isLoading } = useUser();
  const [langModalOpen, setLangModalOpen] = useState(false);
  const t = useTranslations('common');
  const router = useRouter();

  const changeLocale = (newLocale: string) => {
    router.push(router.pathname, router.asPath, { locale: newLocale });
    setLangModalOpen(true);
  };

  return (
    <header
      className={`${isLanding ? 'fixed' : 'sticky top-0 bg-[#24222F]'} z-30 w-full flex flex-row items-center justify-between md:px-17.5 ${isLanding ? 'px-4' : 'px-8.75'} py-6 z-20`}
    >
      {isLoading && <Loader />}
      <h4
        className={`text-[#DDCCAA] font-medium ${!isLanding && 'hidden'} lg:block`}
      >
        MOVIE QUOTES
      </h4>
      <button onClick={openMenu}>
        <i
          className={`bi bi-list text-2xl ${isLanding && 'hidden'} lg:hidden`}
        ></i>
      </button>

      <div className='flex flex-row md:gap-4 gap-2 items-center'>
        <div
          className={`lg:hidden px-5.5 ${router.pathname === '/dashboard' ? 'block' : 'hidden'}`}
        >
          <DashboardSearch
            searchOpen={searchOpen!}
            searchValue={searchValue!}
            setSearchOpen={setSearchOpen!}
            setSearchValue={setSearchValue!}
          />
        </div>

        {!isLanding && user && <QuoteNotifications id={`${user?.id}`} />}

        <div
          className='flex flex-row gap-2 items-center px-5.5 py-1.75 text-base relative hover:cursor-pointer'
          onClick={() => setLangModalOpen((prev) => !prev)}
        >
          <p className='leading-[150%]'>
            {router.locale === 'ka' ? 'ქარ' : 'Eng'}
          </p>
          <i
            className={`bi ${langModalOpen ? 'bi-caret-up-fill' : 'bi-caret-down-fill'}`}
          ></i>
          {langModalOpen && (
            <>
              <div
                className='fixed inset-0 bg-transparent z-40'
                onClick={(e) => {
                  e.stopPropagation();
                  setLangModalOpen(false);
                }}
              />
              <div className='absolute bg-[#181623] top-15 flex flex-col gap-4 w-40 md:-right-10 right-0 p-4 rounded-lg border border-white z-50'>
                <p
                  className='cursor-pointer hover:font-medium w-full'
                  onClick={() => changeLocale('en')}
                >
                  Eng
                </p>
                <p
                  className='cursor-pointer hover:font-medium w-full'
                  onClick={() => changeLocale('ka')}
                >
                  ქარ
                </p>
              </div>
            </>
          )}
        </div>
        {!isVerified && (
          <>
            <span className='md:w-27.25 w-20'>
              <button
                className='w-full leading-[150%] md:py-1.75 md:text-base text-sm py-1.25 md:px-4 px-3.5 bg-[#E31221] rounded-sm text-nowrap'
                onClick={() => setAuthModal?.('signup')}
              >
                {t('signup')}
              </button>
            </span>
            <button
              className='leading-[150%] md:py-1.75 py-1.25 md:px-6.25 px-4 border border-white rounded-sm md:text-base text-sm text-nowrap'
              onClick={() => setAuthModal?.('login')}
            >
              {t('login')}
            </button>
          </>
        )}
        {isVerified && (
          <button
            className='hidden lg:block leading-[150%] py-1.75 px-3.75 border border-white rounded-sm'
            onClick={() => logoutUser()}
          >
            {t('logout')}
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
