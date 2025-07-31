import { Dispatch, FC, SetStateAction } from 'react';
import MainButton from './MainButton';
import { AuthModalType } from '@/types/formTypes';
import { useUser } from '@/store/UserContext';
import Loader from './Loader';

const Header: FC<{
  setAuthModal?: Dispatch<SetStateAction<AuthModalType>>;
  isLanding?: boolean;
}> = ({ setAuthModal, isLanding = true }) => {
  const { user, logoutUser, isLoading } = useUser();

  return (
    <header
      className={`${isLanding ? 'fixed' : 'bg-[#24222F]'} w-full flex flex-row items-center justify-between px-17.5 py-6 z-20`}
    >
      {isLoading && <Loader />}
      <h4 className='text-[#DDCCAA] font-medium'>MOVIE QUOTES</h4>
      <div className='flex flex-row gap-4 items-center'>
        <div className='flex flex-row gap-2 items-center px-5.5 py-1.75'>
          <p className='leading-[150%]'>Eng</p>
          <i className='bi bi-caret-down-fill'></i>
        </div>
        {!user && (
          <>
            <span>
              <MainButton
                isSmaller={true}
                btnText='Sign Up'
                onClick={() => setAuthModal?.('signup')}
              />
            </span>
            <button
              className='leading-[150%] py-1.75 px-3.75 border border-white rounded-sm'
              onClick={() => setAuthModal?.('login')}
            >
              Log in
            </button>
          </>
        )}
        {user && (
          <button
            className='leading-[150%] py-1.75 px-3.75 border border-white rounded-sm'
            onClick={logoutUser}
          >
            Log out
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
