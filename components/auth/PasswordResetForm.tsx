import { AuthModalType } from '@/types/formTypes';
import { Dispatch, FC, SetStateAction } from 'react';
import Input from '../shared/Input';
import { useResetPassword } from '@/hooks/auth/useResetPassword';
import MainButton from '../shared/MainButton';
import Loader from '../shared/Loader';

const PasswordResetForm: FC<{
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const {
    register,
    passwordValue,
    errors,
    onSubmit,
    handleSubmit,
    isPending,
    t,
    v,
  } = useResetPassword(props.setAuthModal);

  return (
    <>
      {isPending && <Loader />}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full flex flex-col gap-6 mt-6.25'
      >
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
        <MainButton btnText={t('button')} />
      </form>
      <button
        className='flex flex-row gap-2.75 items-center mt-8'
        onClick={() => props.setAuthModal('login')}
      >
        <i className='bi bi-arrow-left'></i>
        <p className='text-[#6C757D]'>{t('footer')}</p>
      </button>
    </>
  );
};

export default PasswordResetForm;
