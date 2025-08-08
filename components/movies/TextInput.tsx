import { TextInputProps } from '@/types/props';
import { FC } from 'react';

const TextInput: FC<TextInputProps> = ({
  placeholder,
  label,
  lang,
  errorName,
  inputValue,
  isTextarea = false,
  value,
  ...props
}) => {
  return (
    <div className='relative'>
      <div
        className={`w-full border border-[#6C757D] ${errorName && 'border-[#DC3545]'} px-4 py-2.25 rounded-[0.3rem] flex flex-row items-start`}
      >
        {inputValue && (
          <p className='mr-2 text-[#6C757D] font-medium text-nowrap animate-fade animate-once animate-duration-500'>
            {label}
          </p>
        )}
        {isTextarea ? (
          <textarea
            placeholder={placeholder}
            defaultValue={value}
            className='w-full text-xl resize-none placeholder:text-white focus:placeholder-transparent focus:outline-none'
            {...props}
          />
        ) : (
          <input
            type='text'
            placeholder={placeholder}
            defaultValue={value}
            className='movie-input w-full text-xl placeholder:text-white focus:placeholder-transparent focus:outline-none'
            {...props}
          />
        )}
        {lang && <p className='text-xl text-[#6C757D] pl-8.5'>{lang}</p>}
      </div>
      {errorName && (
        <p className='absolute -bottom-4.5 text-xs text-[#DC3545]'>
          {errorName.message}
        </p>
      )}
    </div>
  );
};

export default TextInput;
