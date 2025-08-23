import { useTranslations } from 'next-intl';
import { FC } from 'react';

const ProfileModal: FC<{
  handleCancel: () => void;
  handleConfirm: () => void;
}> = (props) => {
  const t = useTranslations('profile');

  return (
    <>
      <div className='fixed inset-0 bg-black/20 z-30' />
      <div className='fixed z-40 left-1/2 top-37.5 -translate-x-1/2'>
        <div className='flex flex-col pt-17 pb-4 bg-[#191725] bg-gradient-to-br from-black/0.5 via-white/3 to-white/10 rounded-[0.625rem]'>
          <p className='mx-16 mb-11.25 text-nowrap'>
            Are you sure to make changes ?
          </p>
          <div className='border-t border-[#CED4DA33] mb-5' />
          <div className='mx-5 flex flex-row items-center justify-between'>
            <button
              className='text-[#CED4DA] px-4.25 py-2.25'
              type='button'
              onClick={props.handleCancel}
            >
              {t('cancel')}
            </button>
            <button
              className='px-4.25 py-2.25 bg-[#E31221] rounded-md leading-[150%]'
              onClick={() => {
                props.handleConfirm();
                props.handleCancel();
              }}
            >
              {/* {t('confirm')} */}
              confirm
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileModal;
