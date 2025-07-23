import { AuthModalType } from '@/types/formTypes';
import { Dispatch, FC, SetStateAction } from 'react';
import Input from '../shared/Input';
import { useResetPassword } from '@/hooks/auth/useResetPassword';
import MainButton from '../shared/MainButton';
import Loader from '../shared/Loader';

const PasswordResetForm: FC<{
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const { register, watch, errors, onSubmit, handleSubmit, isPending } =
    useResetPassword(props.setAuthModal);

  return (
    <>
      {isPending && <Loader />}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full flex flex-col gap-6 mt-6.25'
      >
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
        <MainButton btnText='Reset password' />
      </form>
      <button
        className='flex flex-row gap-2.75 items-center mt-8'
        onClick={() => props.setAuthModal('login')}
      >
        <i className='bi bi-arrow-left'></i>
        <p className='text-[#6C757D]'>Back to log in</p>
      </button>
    </>
  );
};

export default PasswordResetForm;
