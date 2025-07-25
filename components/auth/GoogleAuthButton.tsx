import { useGoogleAuth } from '@/hooks/auth/useGoogleAuth';
import { FC } from 'react';

const GoogleAuthButton: FC<{
  btnText: string;
}> = (props) => {
  const { signInWithGoogle } = useGoogleAuth();

  return (
    <>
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
