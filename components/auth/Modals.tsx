import { Dispatch, FC, SetStateAction } from 'react';
import AuthModal from '@/components/auth/AuthModal';
import LoginForm from '@/components/auth/LoginForm';
import SignupForm from '@/components/auth/SignupForm';
import MainButton from '@/components/shared/MainButton';
import ExpiredIcon from '@/public/assets/expired-icon.svg';
import Image from 'next/image';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';
import PasswordResetForm from '@/components/auth/PasswordResetForm';
import { useAuthModal } from '@/hooks/auth/useAuthModal';
import { AuthModalType } from '@/types/formTypes';

const Modals: FC<{
  authModal: AuthModalType;
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const { authModal, setAuthModal, user, handleResendEmail } = useAuthModal(
    props.authModal,
    props.setAuthModal,
  );

  return (
    <>
      {authModal === 'signup' && (
        <AuthModal
          title='Create an account'
          paragraph='start your journey!'
          isForm={true}
          onClose={() => setAuthModal(null)}
        >
          <SignupForm setAuthModal={setAuthModal} />
        </AuthModal>
      )}
      {authModal === 'login' && (
        <AuthModal
          title='Log in to your account'
          paragraph='Welcome back! Please enter your details.'
          isForm={true}
          onClose={() => setAuthModal(null)}
        >
          <LoginForm setAuthModal={setAuthModal} />
        </AuthModal>
      )}
      {authModal === 'email-sent' && (
        <AuthModal
          title='Thank you!'
          paragraph='Please check your email and follow the instructions to
activate your account.'
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={<i className='bi bi-send-check-fill text-[3.563rem]'></i>}
        >
          <MainButton
            btnText='Go to my email'
            isSmaller={true}
            onClick={() => {
              window.open(
                `https://mail.google.com/mail/u/${user?.email}/#search/from:${process.env.NEXT_PUBLIC_EMAIL_SENDER}`,
                '_blank',
              );
            }}
          />
        </AuthModal>
      )}
      {authModal === 'verification-success' && (
        <AuthModal
          title='Thank you!'
          paragraph='Your account has been activated.'
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={<i className='bi bi-check2-circle text-[3.125rem]'></i>}
        >
          <MainButton
            btnText='Log in'
            isSmaller={true}
            onClick={() => setAuthModal('login')}
          />
        </AuthModal>
      )}
      {authModal === 'verification-expired' && (
        <AuthModal
          title='Link expired!'
          paragraph="Login link has expired, because you haven't used it"
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <Image src={ExpiredIcon} alt='expired icon' className='mb-4.5' />
          }
        >
          <MainButton
            btnText='Request another link'
            isSmaller={true}
            onClick={handleResendEmail}
          />
        </AuthModal>
      )}
      {authModal === 'verification-failed' && (
        <AuthModal
          title='Something went wrong!'
          paragraph='Your email is already verified or there is some other problem, please log in and try again.'
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <i className='bi bi-exclamation-circle text-[3.125rem] text-[#E31221]'></i>
          }
        >
          <MainButton
            btnText='login'
            isSmaller={true}
            onClick={() => setAuthModal('login')}
          />
        </AuthModal>
      )}
      {authModal === 'forgot-password' && (
        <AuthModal
          title='Forgot password?'
          paragraph="Enter the email and we'll send an email with
instructions to reset your password"
          isForm={true}
          onClose={() => setAuthModal(null)}
        >
          <ForgotPasswordForm setAuthModal={setAuthModal} />
        </AuthModal>
      )}
      {authModal === 'reset-password' && (
        <AuthModal
          title='Create new password'
          paragraph='Your new password must be different from 
previous used passwords'
          isForm={true}
          onClose={() => setAuthModal(null)}
        >
          <PasswordResetForm setAuthModal={setAuthModal} />
        </AuthModal>
      )}
      {authModal === 'password-recover-email' && (
        <AuthModal
          title='Check your email'
          paragraph='We have sent a password recover instructions 
to your email'
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={<i className='bi bi-send-check-fill text-[3.563rem]'></i>}
        >
          <MainButton
            btnText='Go to my email'
            isSmaller={true}
            onClick={() => {
              window.open(
                `https://mail.google.com/mail/u/${user?.email}/#search/from:${process.env.NEXT_PUBLIC_EMAIL_SENDER}`,
                '_blank',
              );
            }}
          />
          <p
            className='text-[#6C757D] hover:cursor-pointer mt-8'
            onClick={() => setAuthModal(null)}
          >
            Skip, I&apos;ll confirm later
          </p>
        </AuthModal>
      )}
      {authModal === 'password-reset-success' && (
        <AuthModal
          title='Success!'
          paragraph='Your Password changed successfully'
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={<i className='bi bi-check2-circle text-[3.125rem]'></i>}
        >
          <MainButton
            btnText='Log in'
            isSmaller={true}
            onClick={() => setAuthModal('login')}
          />
        </AuthModal>
      )}
      {authModal === 'password-reset-failed' && (
        <AuthModal
          title='Something went wrong!'
          paragraph='This password reset link is already used or there is some other problem. Please try again.'
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <i className='bi bi-exclamation-circle text-[3.125rem] text-[#E31221]'></i>
          }
        >
          <MainButton
            btnText='got to forgot password'
            isSmaller={true}
            onClick={() => setAuthModal('forgot-password')}
          />
        </AuthModal>
      )}
      {authModal === 'account-exists' && (
        <AuthModal
          title='Something went wrong!'
          paragraph='User with this email already exists, please log in with the email from form.'
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <i className='bi bi-exclamation-circle text-[3.125rem] text-[#E31221]'></i>
          }
        >
          <MainButton
            btnText='Log in'
            isSmaller={true}
            onClick={() => setAuthModal('login')}
          />
        </AuthModal>
      )}
    </>
  );
};

export default Modals;
