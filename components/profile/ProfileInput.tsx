import { FC } from 'react';
import { ProfileInputProps } from '@/types/props';
import { useTranslations } from 'next-intl';

const ProfileInput: FC<ProfileInputProps> = ({
  label,
  placeholder,
  setIsEditing,
  isEdited = false,
  ...props
}) => {
  const t = useTranslations('profile');

  return (
    <div className='w-full flex flex-col gap-1 lg:gap-2 relative'>
      <label htmlFor={props.name} className='leading-[150%]'>
        {label}
      </label>
      <div
        className={`flex flex-row items-center w-full bg-transparent lg:bg-[#CED4DA] lg:border-2 border-[#CED4DA] rounded-sm`}
      >
        <input
          type='text'
          id={props.name}
          placeholder={placeholder}
          {...props}
          className='w-full py-1.75 lg:pl-3.25 text-white lg:text-[#212529] placeholder:text-[#6C757D] placeholder:leading-[150%] focus:outline-none'
        />
        {isEdited && (
          <button
            className='lg:hidden text-lg text-[#CED4DA]'
            type='button'
            onClick={setIsEditing}
          >
            {t('edit')}
          </button>
        )}
      </div>
      <span className='lg:hidden w-full border-t border-[#CED4DA80] mt-1' />
    </div>
  );
};

export default ProfileInput;
