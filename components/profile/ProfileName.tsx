import { FC } from 'react';
import Input from '../shared/Input';
import { ProfileNameProps } from '@/types/props';

const ProfileName: FC<ProfileNameProps> = (props) => {
  return (
    <>
      <div className='w-full flex flex-row gap-4 items-end'>
        <Input
          label='Username'
          isRequired={false}
          placeholder={`${props.user?.name}`}
          value={`${props.user?.name}`}
          type='text'
          disabled
        />
        <button
          className='px-4.25 py-2.25'
          type='button'
          onClick={() => props.setIsEditingName((prev) => !prev)}
        >
          Edit
        </button>
      </div>
      {props.isEditingName && (
        <div className='w-full flex flex-row gap-4 items-end pr-19.5 animate-fade animate-once animate-duration-500 animate-ease-in'>
          <Input
            label='New username'
            isRequired={false}
            placeholder='Enter new username'
            type='text'
            errorName={props.errors.name}
            {...props.register('name', {
              required: 'Name is required',
              minLength: {
                value: 3,
                message: 'Name must be at least 3 characterss',
              },
              maxLength: {
                value: 15,
                message: "Name mustn't be longer than 15 characterss",
              },
              validate: (value) =>
                (value && /^[a-z\d]+$/.test(value)) ||
                'Name must contain only lowercase letters or numbers',
            })}
          />
        </div>
      )}
    </>
  );
};

export default ProfileName;
