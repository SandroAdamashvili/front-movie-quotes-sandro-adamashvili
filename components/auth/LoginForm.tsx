import { Dispatch, FC, SetStateAction } from 'react';
import MainButton from '../shared/MainButton';
import { AuthModalType } from '@/types/formTypes';
import Input from '../shared/Input';
import Checkbox from './Checkbox';
import { useLogin } from '@/hooks/auth/useLogin';
import Loader from '../shared/Loader';

const LoginForm: FC<{
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const { register, handleSubmit, errors, onSubmit, isPending } = useLogin();

  return (
    <>
      {isPending && <Loader />}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full mt-6 flex flex-col gap-4'
      >
        <Input
          label='Email'
          isRequired={true}
          type='text'
          placeholder='Enter your email'
          errorName={errors.email}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Invalid email format',
            },
          })}
        />
        <Input
          label='Password'
          isRequired={true}
          type='password'
          placeholder='Password'
          errorName={errors.password}
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 8,
              message: 'Password must be at least 8 characterss',
            },
            maxLength: {
              value: 15,
              message: "Password mustn't be longer than 15 characterss",
            },
            validate: (value) =>
              /^[a-z\d]+$/.test(value) ||
              'Name must contain only lowercase letters or numbers',
          })}
        />
        <div className='w-full flex flex-row items-center justify-between'>
          <Checkbox label='Remember me' {...register('remember')} />
          <p
            className='text-[#0D6EFD] underline hover:cursor-pointer'
            onClick={() => props.setAuthModal('forgot-password')}
          >
            Forgot password
          </p>
        </div>
        <MainButton btnText='Sign in' isSmaller={true} />
        <button
          type='button'
          className='w-full flex flex-row items-center justify-center gap-2 border border-white rounded-sm py-1.75'
        >
          <i className='bi bi-google'></i>
          <p>Sign in with Google</p>
        </button>
      </form>
      <p className='text-[#6C757D] mt-8'>
        Don&apos;t have an account?{' '}
        <span
          className='text-[#0D6EFD] underline hover:cursor-pointer'
          onClick={() => props.setAuthModal('signup')}
        >
          Sign up
        </span>
      </p>
    </>
  );
};

export default LoginForm;
