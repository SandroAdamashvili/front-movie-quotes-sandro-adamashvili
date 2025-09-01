import { useGenresDropdown } from '@/hooks/movies/useGenresDropdown';
import { GenresDropdownProps } from '@/types/props';
import { FC } from 'react';

const GenresDropdown: FC<GenresDropdownProps> = ({
  setValue,
  control,
  errorMessage,
}) => {
  const { genres, genresSelected, dropdownOpen, selectGenre, removeGenre } =
    useGenresDropdown(setValue, control);

  return (
    <div className='w-full relative z-10'>
      <div
        className={`w-full border ${errorMessage ? 'border-[#DC3545]' : 'border-[#6C757D]'} px-4 py-2.25 rounded-[0.3rem] flex flex-row items-center hover:cursor-pointer`}
        onClick={() => setValue('dropdownOpen', !dropdownOpen)}
      >
        {genresSelected.length === 0 ? (
          <p className='md:text-xl w-full'>ჟანრი/genre</p>
        ) : (
          <div className='flex flex-row gap-1 w-full overflow-x-scroll hide-scroll'>
            {genresSelected.map((genre: string) => (
              <div
                key={genre}
                className='flex flex-row gap-1 items-center shrink-0 bg-[#6C757D] px-1.5 pt-1 rounded-xs'
                onClick={(e) => e.stopPropagation()}
              >
                <p className='text-sm leading-5.5'>{genre}</p>
                <i
                  className='bi bi-x cursor-pointer'
                  onClick={() => removeGenre(genre)}
                ></i>
              </div>
            ))}
          </div>
        )}
        <i
          className={`bi ${
            dropdownOpen ? 'bi-caret-up-fill' : 'bi-caret-down-fill'
          } text-xl text-[#6C757D] ml-auto`}
        ></i>
      </div>

      {errorMessage && (
        <p className='absolute -bottom-4.5 text-xs text-[#DC3545]'>
          {errorMessage}
        </p>
      )}

      {dropdownOpen && (
        <div className='absolute w-full top-14 bg-[#11101A] left-0 border border-[#6C757D] rounded-sm'>
          {genres &&
            genres.map(
              (genre: string) =>
                !genresSelected.includes(genre) && (
                  <p
                    key={genre}
                    className='hover:cursor-pointer hover:font-medium hover:bg-[#181725] px-4 py-2'
                    onClick={() => selectGenre(genre)}
                  >
                    {genre}
                  </p>
                ),
            )}
        </div>
      )}
    </div>
  );
};

export default GenresDropdown;
