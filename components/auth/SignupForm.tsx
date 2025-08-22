import { AuthModalType } from '@/types/formTypes';
import { Dispatch, FC, SetStateAction } from 'react';
import Input from '../shared/Input';
import MainButton from '../shared/MainButton';
import { useSignup } from '@/hooks/auth/useSignup';
import Loader from '../shared/Loader';
import GoogleAuthButton from './GoogleAuthButton';

const SignupForm: FC<{
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const {
    register,
    handleSubmit,
    passwordValue,
    errors,
    onSubmit,
    isPending,
    t,
    v,
  } = useSignup(props.setAuthModal);

  return (
    <>
      {isPending && <Loader />}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full mt-6 flex flex-col gap-4'
      >
        <Input
          label={t('name.label')}
          isRequired={true}
          type='text'
          placeholder={t('name.placeholder')}
          errorName={errors.name}
          {...register('name', {
            required: v('name.required'),
            minLength: {
              value: 3,
              message: v('name.min_length'),
            },
            maxLength: {
              value: 15,
              message: v('name.max_length'),
            },
            validate: (value) =>
              /^[a-z\d]+$/.test(value) || v('name.lowercase_or_numbers'),
          })}
        />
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
        <Input
          label={t('confirm_password.label')}
          isRequired={true}
          type='password'
          placeholder={t('confirm_password.placeholder')}
          errorName={errors.password_confirmation}
          {...register('password_confirmation', {
            required: v('confirm_password.required'),
            validate: (value) =>
              value === passwordValue || v('confirm_password.password_match'),
          })}
        />
        <span className='mt-2'>
          <MainButton btnText={t('button')} isSmaller={true} />
        </span>
        <GoogleAuthButton btnText={t('google_btn')} />
      </form>
      <p className='text-[#6C757D] mt-8'>
        {t('footer')}{' '}
        <span
          className='text-[#0D6EFD] underline hover:cursor-pointer'
          onClick={() => props.setAuthModal('login')}
        >
          {t('login')}
        </span>
      </p>
    </>
  );
};

export default SignupForm;
