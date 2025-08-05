import { Dispatch, FC, SetStateAction } from 'react';
import MainButton from '../shared/MainButton';
import Input from '../shared/Input';
import { useForgotPassword } from '@/hooks/auth/useForgotPassword';
import { AuthModalType } from '@/types/formTypes';
import Loader from '../shared/Loader';

const ForgotPasswordForm: FC<{
  setAuthModal: Dispatch<SetStateAction<AuthModalType>>;
}> = (props) => {
  const { register, handleSubmit, errors, onSubmit, isPending, t, v } =
    useForgotPassword(props.setAuthModal);

  return (
    <>
      {isPending && <Loader />}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full flex flex-col gap-6 mt-6.25'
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

export default ForgotPasswordForm;
