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
import { useTranslations } from 'next-intl';

const Modals: FC<{
  authModal: AuthModalType;
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const { authModal, setAuthModal, user, handleResendEmail } = useAuthModal(
    props.authModal,
    props.setAuthModal,
  );
  const t = useTranslations('landing');

  return (
    <>
      {authModal === 'signup' && (
        <AuthModal
          title={t('signup.title')}
          paragraph={t('signup.paragraph')}
          isForm={true}
          onClose={() => setAuthModal(null)}
        >
          <SignupForm setAuthModal={setAuthModal} />
        </AuthModal>
      )}
      {authModal === 'login' && (
        <AuthModal
          title={t('login.title')}
          paragraph={t('login.paragraph')}
          isForm={true}
          onClose={() => setAuthModal(null)}
        >
          <LoginForm setAuthModal={setAuthModal} />
        </AuthModal>
      )}
      {authModal === 'email-sent' && (
        <AuthModal
          title={t('email_sent.title')}
          paragraph={t('email_sent.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={<i className='bi bi-send-check-fill text-[3.563rem]'></i>}
        >
          <MainButton
            btnText={t('email_sent.button')}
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
          title={t('verification_success.title')}
          paragraph={t('verification_success.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={<i className='bi bi-check2-circle text-[3.125rem]'></i>}
        >
          <MainButton
            btnText={t('verification_success.button')}
            isSmaller={true}
            onClick={() => setAuthModal('login')}
          />
        </AuthModal>
      )}
      {authModal === 'verification-expired' && (
        <AuthModal
          title={t('verification_expired.title')}
          paragraph={t('verification_expired.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <Image src={ExpiredIcon} alt='expired icon' className='mb-4.5' />
          }
        >
          <MainButton
            btnText={t('verification_expired.button')}
            isSmaller={true}
            onClick={handleResendEmail}
          />
        </AuthModal>
      )}
      {authModal === 'verification-failed' && (
        <AuthModal
          title={t('verification_failed.title')}
          paragraph={t('verification_failed.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <i className='bi bi-exclamation-circle text-[3.125rem] text-[#E31221]'></i>
          }
        >
          <MainButton
            btnText={t('verification_failed.button')}
            isSmaller={true}
            onClick={() => setAuthModal('login')}
          />
        </AuthModal>
      )}
      {authModal === 'forgot-password' && (
        <AuthModal
          title={t('forgot_password.title')}
          paragraph={t('forgot_password.paragraph')}
          isForm={true}
          onClose={() => setAuthModal(null)}
        >
          <ForgotPasswordForm setAuthModal={setAuthModal} />
        </AuthModal>
      )}
      {authModal === 'reset-password' && (
        <AuthModal
          title={t('reset_password.title')}
          paragraph={t('reset_password.paragraph')}
          isForm={true}
          onClose={() => setAuthModal(null)}
        >
          <PasswordResetForm setAuthModal={setAuthModal} />
        </AuthModal>
      )}
      {authModal === 'password-recover-email' && (
        <AuthModal
          title={t('password_recover_email.title')}
          paragraph={t('password_recover_email.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={<i className='bi bi-send-check-fill text-[3.563rem]'></i>}
        >
          <MainButton
            btnText={t('password_recover_email.button')}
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
            {t('password_recover_email.footer')}
          </p>
        </AuthModal>
      )}
      {authModal === 'password-reset-success' && (
        <AuthModal
          title={t('password_reset_success.title')}
          paragraph={t('password_reset_success.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={<i className='bi bi-check2-circle text-[3.125rem]'></i>}
        >
          <MainButton
            btnText={t('password_reset_success.button')}
            isSmaller={true}
            onClick={() => setAuthModal('login')}
          />
        </AuthModal>
      )}
      {authModal === 'password-reset-failed' && (
        <AuthModal
          title={t('password_reset_failed.title')}
          paragraph={t('password_reset_failed.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <i className='bi bi-exclamation-circle text-[3.125rem] text-[#E31221]'></i>
          }
        >
          <MainButton
            btnText={t('password_reset_failed.button')}
            isSmaller={true}
            onClick={() => setAuthModal('forgot-password')}
          />
        </AuthModal>
      )}
      {authModal === 'account-exists' && (
        <AuthModal
          title={t('account_exists.title')}
          paragraph={t('account_exists.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <i className='bi bi-exclamation-circle text-[3.125rem] text-[#E31221]'></i>
          }
        >
          <MainButton
            btnText={t('account_exists.button')}
            isSmaller={true}
            onClick={() => setAuthModal('login')}
          />
        </AuthModal>
      )}
      {authModal === 'reset-password-expired' && (
        <AuthModal
          title={t('reset_password_expired.title')}
          paragraph={t('reset_password_expired.paragraph')}
          isForm={false}
          onClose={() => setAuthModal(null)}
          image={
            <Image src={ExpiredIcon} alt='expired icon' className='mb-4.5' />
          }
        >
          <MainButton
            btnText={t('reset_password_expired.button')}
            isSmaller={true}
            onClick={() => setAuthModal('forgot-password')}
          />
        </AuthModal>
      )}
    </>
  );
};

export default Modals;
