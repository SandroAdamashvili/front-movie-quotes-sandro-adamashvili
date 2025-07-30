import Input from '@/components/shared/Input';
import Loader from '@/components/shared/Loader';
import PageLayout from '@/components/shared/PageLayout';
import { useUser } from '@/store/UserContext';
import Image from 'next/image';
import { FC, useState } from 'react';

const Profile: FC = () => {
  const { user, isLoading } = useUser();

  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);

  const [name, setName] = useState(user?.name || '');
  const [password, setPassword] = useState('');

  return (
    <PageLayout>
      <div className='ml-30'>
        <h3 className='text-2xl font-medium ml-15 mb-13.5'>My profile</h3>
        {isLoading ? (
          <Loader />
        ) : (
          <div className='w-250 flex flex-col items-center gap-10 my-18.25 px-48 py-30.75 bg-[#11101A] rounded-xl'>
            <div className='relative w-47 text-center'>
              <Image
                src={user ? `${user?.avatar}` : ''}
                alt='user avatar'
                width={188}
                height={188}
                className='h-47 rounded-full absolute bottom-7'
              />
              <p>Upload new photo</p>
            </div>
            <div className='w-full flex flex-row gap-4 items-end'>
              <Input
                label='Username'
                isRequired={false}
                placeholder={`${user?.name}`}
                value={`${user?.name}`}
                type='text'
                disabled
              />
              <button
                className='px-4.25 py-2.25'
                onClick={() => setIsEditingName((prev) => !prev)}
              >
                Edit
              </button>
            </div>
            {isEditingName && (
              <div className='w-full flex flex-row gap-4 items-end pr-19.5 animate-fade animate-once animate-duration-500 animate-ease-in'>
                <Input
                  label='New username'
                  isRequired={false}
                  placeholder='Enter new username'
                  type='text'
                />
              </div>
            )}
            <div className='w-full flex flex-row gap-4 items-end pr-19.5'>
              <Input
                label='Email'
                isRequired={false}
                placeholder={`${user?.email}`}
                value={`${user?.email}`}
                type='text'
                disabled
              />
            </div>
            <div className='w-full flex flex-row gap-4 items-end'>
              <Input
                label='Password'
                isRequired={false}
                placeholder='password'
                value='password'
                type='password'
                disabled
              />
              <button
                className='px-4.25 py-2.25'
                onClick={() => setIsEditingPassword((prev) => !prev)}
              >
                Edit
              </button>
            </div>
            {isEditingPassword && (
              <div className='w-full pr-19.5 flex flex-col gap-10 animate-fade-down animate-once animate-duration-500 animate-ease-in-out'>
                <div className='w-full p-6 border border-[#CED4DA33] rounded-sm'>
                  <p className='mb-4'>Passwords should contain</p>
                  <li className='text-sm text-[#9C9A9A]'>
                    8 or more characters
                  </li>
                  <li className='text-sm text-[#9C9A9A]'>
                    lower than 15 lowercase character
                  </li>
                </div>
                <div className='w-full'>
                  <Input
                    label='New password'
                    isRequired={false}
                    placeholder='Enter new password'
                    type='password'
                  />
                </div>
                <div className='w-full'>
                  <Input
                    label='Confirm password'
                    isRequired={false}
                    placeholder='Confirm new password'
                    type='password'
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default Profile;
