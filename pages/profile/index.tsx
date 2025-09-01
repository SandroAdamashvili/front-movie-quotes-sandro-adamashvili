import AvatarUpload from '@/components/profile/AvatarUpload';
import ProfileInput from '@/components/profile/ProfileInput';
import ProfileModal from '@/components/profile/ProfileModal';
import ProfileName from '@/components/profile/ProfileName';
import ProfilePassword from '@/components/profile/ProfilePassword';
import Loader from '@/components/shared/Loader';
import PageLayout from '@/components/shared/PageLayout';
import { useEditProfile } from '@/hooks/dashboard/useEditProfile';
import { loadMessages } from '@/services/http';
import { GetStaticPropsContext } from 'next';
import { FC } from 'react';
import { Slide, ToastContainer } from 'react-toastify';

const Profile: FC = () => {
  const {
    router,
    user,
    isLoading,
    register,
    control,
    handleSubmit,
    handleCancel,
    errors,
    trigger,
    onSubmit,
    avatarPreview,
    avatarInputRef,
    avatarError,
    handleAvatarChange,
    isEditingName,
    isEditingPassword,
    setIsEditingName,
    setIsEditingPassword,
    confirmModalOpen,
    setConfirmModalOpen,
    t,
  } = useEditProfile();

  return (
    <PageLayout>
      <form onSubmit={handleSubmit(onSubmit)} className='w-full lg:ml-30 mb-30'>
        <ToastContainer
          position='top-center'
          autoClose={3000}
          hideProgressBar
          newestOnTop={false}
          rtl={false}
          draggable
          pauseOnHover={false}
          closeButton={({ closeToast }) => (
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeToast();
              }}
              className='ml-auto flex items-center justify-center'
              type='button'
            >
              <i className='bi bi-x text-2xl text-[#68736E]'></i>
            </button>
          )}
          transition={Slide}
        />
        <h3 className='hidden lg:block text-2xl font-medium ml-15 mb-13.5'>
          {t('my_profile')}
        </h3>
        <div className='lg:hidden w-full px-8 py-4'>
          <button onClick={() => router.back()} type='button'>
            <i className='bi bi-arrow-left-short text-[2rem]'></i>
          </button>
        </div>
        {isLoading ? (
          <Loader />
        ) : (
          <div
            className={`max-w-250 flex flex-col items-center gap-7.5 lg:gap-10 lg:my-18.25 px-8 lg:px-30 2xl:px-51.25 ${isEditingName || isEditingPassword ? 'py-20' : 'pt-6 pb-40'} lg:py-30.75 bg-[#24222F] lg:bg-[#11101A] rounded-xl`}
          >
            <div
              className={`${(isEditingName || isEditingPassword) && 'hidden lg:block'} mb-7.5 lg:mb-0`}
            >
              <AvatarUpload
                avatarPreview={avatarPreview}
                inputRef={avatarInputRef}
                user={user}
                handleAvatarChange={handleAvatarChange}
                avatarError={avatarError}
              />
            </div>

            <div
              className={`w-full lg:flex flex-col items-center gap-10 ${isEditingPassword && 'hidden lg:block'}`}
            >
              <ProfileName
                errors={errors}
                isEditingName={isEditingName}
                register={register}
                setIsEditingName={setIsEditingName}
                user={user}
              />
            </div>

            <div
              className={`w-full flex flex-row gap-4 items-end ${(isEditingName || isEditingPassword) && 'hidden lg:block'}`}
            >
              <ProfileInput
                label={t('email')}
                placeholder={`${user?.email}`}
                value={`${user?.email}`}
                type='text'
                disabled
              />
            </div>
            <div
              className={`w-full lg:flex flex-col items-center gap-10 ${isEditingName && 'hidden lg:block'}`}
            >
              <ProfilePassword
                errors={errors}
                isEditingPassword={isEditingPassword}
                register={register}
                setIsEditingPassword={setIsEditingPassword}
                user={user}
                control={control}
              />
            </div>
          </div>
        )}
        {(isEditingName ||
          isEditingPassword ||
          avatarInputRef.current?.value) && (
          <div className='max-w-250 px-8 lg:px-0 flex flex-row items-center justify-between lg:justify-end gap-2.25 mt-7.5 lg:mt-0'>
            <button
              className='lg:text-xl text-[#CED4DA] px-4.25 py-2.25'
              type='button'
              onClick={handleCancel}
            >
              {t('cancel')}
            </button>
            <button
              className='hidden lg:block lg:text-2xl px-4.25 py-2.25 bg-[#E31221] rounded-md leading-[150%]'
              type='submit'
            >
              {t('save_changes')}
            </button>
            <button
              className='lg:hidden lg:text-2xl px-4.25 py-2.25 bg-[#E31221] rounded-md leading-[150%]'
              type='button'
              onClick={async () => {
                const isValid = await trigger();
                if (isValid) {
                  setConfirmModalOpen(true);
                }
              }}
            >
              {t('edit')}
            </button>
          </div>
        )}
      </form>
      {confirmModalOpen && (
        <ProfileModal
          handleCancel={() => setConfirmModalOpen(false)}
          handleConfirm={handleSubmit(onSubmit)}
        />
      )}
    </PageLayout>
  );
};

export default Profile;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const messages = await loadMessages(locale!);
  return { props: { messages } };
}
