import { FC } from 'react';
import Input from '../shared/Input';
import { ProfileNameProps } from '@/types/props';
import { useTranslations } from 'next-intl';
import ProfileInput from './ProfileInput';

const ProfileName: FC<ProfileNameProps> = (props) => {
  const t = useTranslations('profile');
  const v = useTranslations('validations');

  return (
    <>
      <div
        className={`w-full flex flex-row gap-4 items-end lg:relative ${props.isEditingName && 'hidden lg:block'}`}
      >
        <ProfileInput
          label={t('username')}
          placeholder={`${props.user?.name}`}
          value={`${props.user?.name}`}
          setIsEditing={() => props.setIsEditingName((prev) => !prev)}
          isEdited={true}
          disabled
        />
        <button
          className='hidden lg:block py-2.25 absolute -right-20 bottom-0'
          type='button'
          onClick={() => props.setIsEditingName((prev) => !prev)}
        >
          {t('edit')}
        </button>
      </div>
      {props.isEditingName && (
        <div className='w-full flex flex-row gap-4 items-end animate-fade animate-once animate-duration-500 animate-ease-in'>
          <Input
            label={t('new_username')}
            isRequired={false}
            placeholder={t('new_username_placeholder')}
            type='text'
            errorName={props.errors.name}
            {...props.register('name', {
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
                (value && /^[a-z\d]+$/.test(value)) ||
                v('name.lowercase_or_numbers'),
            })}
          />
        </div>
      )}
    </>
  );
};

export default ProfileName;
