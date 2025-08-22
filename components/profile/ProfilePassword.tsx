import { FC } from 'react';
import Input from '../shared/Input';
import { ProfilePasswordProps } from '@/types/props';
import { useTranslations } from 'next-intl';
import ProfileInput from './ProfileInput';
import { useWatch } from 'react-hook-form';

const ProfilePassword: FC<ProfilePasswordProps> = (props) => {
  const t = useTranslations('profile');
  const v = useTranslations('validations');

  const passwordValue = useWatch({ control: props.control, name: 'password' });

  return (
    <>
      <div
        className={`w-full flex flex-row gap-4 items-end relative ${props.isEditingPassword && 'hidden lg:block'}`}
      >
        <ProfileInput
          label={t('password')}
          placeholder='password'
          value='••••••••'
          setIsEditing={() => props.setIsEditingPassword((prev) => !prev)}
          isEdited={!props.user?.google_id}
          disabled
        />
        {!props.user?.google_id && (
          <button
            className='hidden lg:block py-2.25 absolute -right-20 bottom-0'
            type='button'
            onClick={() => props.setIsEditingPassword((prev) => !prev)}
          >
            {t('edit')}
          </button>
        )}
      </div>
      {props.isEditingPassword && !props.user?.google_id && (
        <div className='w-full flex flex-col gap-5 lg:gap-10 animate-fade-down animate-once animate-duration-500 animate-ease-in-out'>
          <div className='w-full p-6 border border-[#CED4DA33] rounded-sm'>
            <p className='mb-4'>{t('passwords_should_contain')}</p>
            <li className='text-sm text-[#9C9A9A]'>{t('min_characters')}</li>
            <li className='text-sm text-[#9C9A9A]'>{t('max_characters')}</li>
          </div>
          <div className='w-full'>
            <Input
              label={t('new_password')}
              isRequired={false}
              placeholder={t('new_password_placeholder')}
              type='password'
              errorName={props.errors.password}
              {...props.register('password', {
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
                  (value && /^[a-z\d]+$/.test(value)) ||
                  v('password.lowercase_or_numbers'),
              })}
            />
          </div>
          <div className='w-full'>
            <Input
              label={t('confirm_password')}
              isRequired={false}
              placeholder={t('confirm_password_placeholder')}
              type='password'
              errorName={props.errors.password_confirmation}
              {...props.register('password_confirmation', {
                required: v('confirm_password.required'),
                validate: (value) =>
                  value === passwordValue ||
                  v('confirm_password.password_match'),
              })}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ProfilePassword;
