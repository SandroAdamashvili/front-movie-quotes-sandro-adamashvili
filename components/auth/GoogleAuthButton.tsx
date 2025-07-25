import { useGoogleAuth } from '@/hooks/auth/useGoogleAuth';
import { Dispatch, FC, SetStateAction } from 'react';
import Loader from '../shared/Loader';
import { AuthModalType } from '@/types/formTypes';

const GoogleAuthButton: FC<{
  btnText: string;
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const { signInWithGoogle, isPending } = useGoogleAuth(props.setAuthModal);

  return (
    <>
      {isPending && <Loader />}
      <button
        type='button'
        onClick={() => signInWithGoogle()}
        className='w-full flex flex-row items-center justify-center gap-2 border border-white rounded-sm py-1.75'
      >
        <i className='bi bi-google'></i>
        <p>{props.btnText}</p>
      </button>
    </>
  );
};

export default GoogleAuthButton;
