import { InputProps } from '@/types/props';
import { FC, useState } from 'react';

const Input: FC<InputProps> = ({
  label,
  isRequired,
  type,
  placeholder,
  errorName,
  ...props
}) => {
  const [passwordHidden, setPasswordHidden] = useState(true);

  return (
    <div className='w-full flex flex-col gap-2 relative'>
      <label htmlFor={props.name} className='leading-[150%]'>
        {label} {isRequired && <span className='text-[#DC3545]'>*</span>}
      </label>
      <div
        className={`flex flex-row items-center w-full bg-[#CED4DA] border-2 border-[#CED4DA] ${errorName && 'border-[#DC3545]'} rounded-sm`}
      >
        <input
          type={
            type === 'password' ? (passwordHidden ? 'password' : 'text') : type
          }
          id={props.name}
          placeholder={placeholder}
          {...props}
          className='w-full py-1.75 pl-3.25 text-[#212529] placeholder:text-[#6C757D] placeholder:leading-[150%] focus:outline-none'
        />
        {type === 'password' && (
          <i
            className={`bi ${passwordHidden ? 'bi-eye-slash' : 'bi-eye'} text-[#6C757D] w-3.5 mr-3.5 hover:cursor-pointer`}
            onClick={() => setPasswordHidden((prev) => !prev)}
          ></i>
        )}
      </div>

      {errorName && (
        <p className='absolute -bottom-4.5 text-xs text-[#DC3545]'>
          {errorName.message}
        </p>
      )}
    </div>
  );
};

export default Input;
