import { QuoteTextInputProps } from '@/types/props';
import { FC } from 'react';

const QuoteTextInput: FC<QuoteTextInputProps> = ({
  placeholder,
  lang,
  errorName,
  value,
  ...props
}) => {
  return (
    <div className='relative'>
      <div className='h-21.5 flex flex-row gap-4 items-start pl-3.25 pr-5 py-2.25 border border-[#6C757DB2] rounded-sm mb-6'>
        <textarea
          placeholder={placeholder}
          className='h-full md:text-2xl italic w-full text-wrap break-words focus:outline-none placeholder:text-[#CED4DA] sm:placeholder:text-white resize-none hide-scroll'
          defaultValue={value}
          {...props}
        />
        <p className='md:text-xl text-[#6C757D]'>{lang}</p>
      </div>
      {errorName && (
        <p className='absolute -bottom-5 text-sm text-[#DC3545]'>
          {errorName.message}
        </p>
      )}
    </div>
  );
};

export default QuoteTextInput;
