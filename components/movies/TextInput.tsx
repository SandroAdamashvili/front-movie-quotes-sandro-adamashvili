import { TextInputProps } from '@/types/props';
import { FC } from 'react';
import { useWatch } from 'react-hook-form';

const TextInput: FC<TextInputProps> = ({
  placeholder,
  label,
  lang,
  errorName,
  inputName,
  control,
  isTextarea = false,
  value,
  ...props
}) => {
  const inputValue = useWatch({ control, name: inputName });

  return (
    <div className='relative'>
      <div
        className={`w-full border border-[#6C757D] ${errorName && 'border-[#DC3545]'} px-4 py-2.25 rounded-[0.3rem] flex md:flex-row ${isTextarea ? 'items-start h-21.5 flex-col gap-1' : 'items-center h-12 flex-row'}`}
      >
        {(inputValue || value) && (
          <p className='mr-2 text-[#6C757D] font-medium text-nowrap animate-fade animate-once animate-duration-500'>
            {label}
          </p>
        )}
        {isTextarea ? (
          <textarea
            placeholder={placeholder}
            defaultValue={value}
            className='w-full h-full md:text-xl px-1 md:px-0 resize-none placeholder:text-white focus:placeholder-transparent focus:outline-none hide-scroll'
            {...props}
          />
        ) : (
          <input
            type='text'
            placeholder={placeholder}
            defaultValue={value}
            className='movie-input w-full md:text-xl placeholder:text-white focus:placeholder-transparent focus:outline-none'
            {...props}
          />
        )}
        {lang && (
          <p
            className={`md:text-xl text-[#6C757D] pl-2 md:pl-8.5 md:static ${isTextarea && 'absolute right-4'}`}
          >
            {lang}
          </p>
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

export default TextInput;
