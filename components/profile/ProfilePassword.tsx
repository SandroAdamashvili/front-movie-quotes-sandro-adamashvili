import { FC } from 'react';
import Input from '../shared/Input';
import { ProfilePasswordProps } from '@/types/props';

const ProfilePassword: FC<ProfilePasswordProps> = (props) => {
  return (
    <>
      <div
        className={`w-full flex flex-row gap-4 items-end ${props.user?.google_id && 'pr-19.5'}`}
      >
        <Input
          label='Password'
          isRequired={false}
          placeholder='password'
          value='••••••••'
          type='text'
          disabled
        />
        {!props.user?.google_id && (
          <button
            className='px-4.25 py-2.25'
            type='button'
            onClick={() => props.setIsEditingPassword((prev) => !prev)}
          >
            Edit
          </button>
        )}
      </div>
      {props.isEditingPassword && !props.user?.google_id && (
        <div className='w-full pr-19.5 flex flex-col gap-10 animate-fade-down animate-once animate-duration-500 animate-ease-in-out'>
          <div className='w-full p-6 border border-[#CED4DA33] rounded-sm'>
            <p className='mb-4'>Passwords should contain</p>
            <li className='text-sm text-[#9C9A9A]'>8 or more characters</li>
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
              errorName={props.errors.password}
              {...props.register('password', {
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
                  (value && /^[a-z\d]+$/.test(value)) ||
                  'Password must contain only lowercase letters or numbers',
              })}
            />
          </div>
          <div className='w-full'>
            <Input
              label='Confirm password'
              isRequired={false}
              placeholder='Confirm new password'
              type='password'
              errorName={props.errors.password_confirmation}
              {...props.register('password_confirmation', {
                required: 'Password is required',
                validate: (value) =>
                  value === props.watch('password') || 'Passwords do not match',
              })}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ProfilePassword;
