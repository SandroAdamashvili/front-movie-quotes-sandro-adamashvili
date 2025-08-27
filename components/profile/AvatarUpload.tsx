import { AvatarUploadProps } from '@/types/props';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { FC } from 'react';

const AvatarUpload: FC<AvatarUploadProps> = (props) => {
  const t = useTranslations('profile');

  return (
    <div
      className='relative w-47 text-center cursor-pointer'
      onClick={() => props.inputRef.current?.click()}
    >
      <Image
        src={props.avatarPreview || props.user?.avatar!}
        alt='user avatar'
        width={188}
        height={188}
        className='h-47 rounded-full lg:absolute bottom-7 object-cover'
      />
      <input
        type='file'
        id='avatarInput'
        ref={props.inputRef}
        className='hidden'
        accept='image/*'
        onChange={props.handleAvatarChange}
      />
      <div className='relative'>
        <p className='text-nowrap text-center'>{t('upload_photo')}</p>
        <p className='absolute left-0 -bottom-8 text-xs text-[#DC3545] text-center'>
          {props.avatarError}
        </p>
      </div>
    </div>
  );
};

export default AvatarUpload;
