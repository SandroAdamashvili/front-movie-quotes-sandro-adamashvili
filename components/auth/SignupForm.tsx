import { AuthModalType } from '@/types/formTypes';
import { Dispatch, FC, SetStateAction } from 'react';
import Input from '../shared/Input';
import MainButton from '../shared/MainButton';
import { useSignup } from '@/hooks/auth/useSignup';
import Loader from '../shared/Loader';

const SignupForm: FC<{
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const { register, handleSubmit, watch, errors, onSubmit, isPending } =
    useSignup(props.setAuthModal);

  return (
    <>
      {isPending && <Loader />}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full mt-6 flex flex-col gap-4'
      >
        <Input
          label='Name'
          isRequired={true}
          type='text'
          placeholder='At least 3 & max.15 lower case characters'
          errorName={errors.name}
          {...register('name', {
            required: 'Name is required',
            minLength: {
              value: 3,
              message: 'Name must be at least 3 characterss',
            },
            maxLength: {
              value: 15,
              message: "Name mustn't be longer than 15 characterss",
            },
            validate: (value) =>
              /^[a-z\d]+$/.test(value) ||
              'Name must contain only lowercase letters or numbers',
          })}
        />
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
          placeholder='At least 8 & max.15 lower case characters'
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
        <Input
          label='Confirm password'
          isRequired={true}
          type='password'
          placeholder='Confirm password'
          errorName={errors.password_confirmation}
          {...register('password_confirmation', {
            required: 'Password is required',
            validate: (value) =>
              value === watch('password') || 'Passwords do not match',
          })}
        />
        <span className='mt-2'>
          <MainButton btnText='Get started' isSmaller={true} />
        </span>
        <button
          type='button'
          className='w-full flex flex-row items-center justify-center gap-2 border border-white rounded-sm py-1.75'
        >
          <i className='bi bi-google'></i>
          <p>Sign up with Google</p>
        </button>
      </form>
      <p className='text-[#6C757D] mt-8'>
        Already have an account?{' '}
        <span
          className='text-[#0D6EFD] underline hover:cursor-pointer'
          onClick={() => props.setAuthModal('login')}
        >
          Log in
        </span>
      </p>
    </>
  );
};

export default SignupForm;
