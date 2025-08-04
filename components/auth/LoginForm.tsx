import { Dispatch, FC, SetStateAction } from 'react';
import MainButton from '../shared/MainButton';
import { AuthModalType } from '@/types/formTypes';
import Input from '../shared/Input';
import Checkbox from './Checkbox';
import { useLogin } from '@/hooks/auth/useLogin';
import Loader from '../shared/Loader';
import GoogleAuthButton from './GoogleAuthButton';

const LoginForm: FC<{
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const { register, handleSubmit, errors, onSubmit, isPending, t, v } =
    useLogin();

  return (
    <>
      {isPending && <Loader />}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full mt-6 flex flex-col gap-4'
      >
        <Input
          label={t('email.label')}
          isRequired={true}
          type='text'
          placeholder={t('email.placeholder')}
          errorName={errors.email}
          {...register('email', {
            required: v('email.required'),
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: v('email.invalid_email'),
            },
          })}
        />
        <Input
          label={t('password.label')}
          isRequired={true}
          type='password'
          placeholder={t('password.placeholder')}
          errorName={errors.password}
          {...register('password', {
            required: v('password.required'),
            minLength: {
              value: 8,
              message: v('password.min_length'),
            },
            maxLength: {
              value: 15,
              message: v('password.max_length'),
            },
            validate: (value) =>
              /^[a-z\d]+$/.test(value) || v('password.lowercase_or_numbers'),
          })}
        />
        <div className='w-full flex flex-row items-center justify-between'>
          <Checkbox label={t('remember_me')} {...register('remember')} />
          <p
            className='text-[#0D6EFD] underline hover:cursor-pointer'
            onClick={() => props.setAuthModal('forgot-password')}
          >
            {t('forgot_password')}
          </p>
        </div>
        <MainButton btnText={t('button')} isSmaller={true} />
        <GoogleAuthButton btnText={t('google_btn')} />
      </form>
      <p className='text-[#6C757D] mt-8'>
        {t('footer')}{' '}
        <span
          className='text-[#0D6EFD] underline hover:cursor-pointer'
          onClick={() => props.setAuthModal('signup')}
        >
          {t('signup')}
        </span>
      </p>
    </>
  );
};

export default LoginForm;
