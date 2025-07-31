import { AvatarUploadProps } from '@/types/props';
import Image from 'next/image';
import { FC } from 'react';

const AvatarUpload: FC<AvatarUploadProps> = (props) => {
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
        className='h-47 rounded-full absolute bottom-7'
      />
      <input
        type='file'
        id='avatarInput'
        ref={props.inputRef}
        className='hidden'
        accept='image/*'
        onChange={props.handleAvatarChange}
      />
      <p>Upload new photo</p>
    </div>
  );
};

export default AvatarUpload;
