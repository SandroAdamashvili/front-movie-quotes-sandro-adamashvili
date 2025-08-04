import AvatarUpload from '@/components/profile/AvatarUpload';
import ProfileName from '@/components/profile/ProfileName';
import ProfilePassword from '@/components/profile/ProfilePassword';
import Input from '@/components/shared/Input';
import Loader from '@/components/shared/Loader';
import PageLayout from '@/components/shared/PageLayout';
import { useEditProfile } from '@/hooks/dashboard/useEditProfile';
import { loadMessages } from '@/services/http';
import { GetStaticPropsContext } from 'next';
import { FC } from 'react';

const Profile: FC = () => {
  const {
    user,
    isLoading,
    register,
    watch,
    handleSubmit,
    handleCancel,
    errors,
    onSubmit,
    avatarPreview,
    avatarInputRef,
    handleAvatarChange,
    isEditingName,
    isEditingPassword,
    setIsEditingName,
    setIsEditingPassword,
    t,
  } = useEditProfile();

  return (
    <PageLayout>
      <form onSubmit={handleSubmit(onSubmit)} className='ml-30 mb-30'>
        <h3 className='text-2xl font-medium ml-15 mb-13.5'>
          {t('my_profile')}
        </h3>
        {isLoading ? (
          <Loader />
        ) : (
          <div className='w-250 flex flex-col items-center gap-10 my-18.25 px-51.25 py-30.75 bg-[#11101A] rounded-xl'>
            <AvatarUpload
              avatarPreview={avatarPreview}
              inputRef={avatarInputRef}
              user={user}
              handleAvatarChange={handleAvatarChange}
            />
            <ProfileName
              errors={errors}
              isEditingName={isEditingName}
              register={register}
              setIsEditingName={setIsEditingName}
              user={user}
            />
            <div className='w-full flex flex-row gap-4 items-end'>
              <Input
                label={t('email')}
                isRequired={false}
                placeholder={`${user?.email}`}
                value={`${user?.email}`}
                type='text'
                disabled
              />
            </div>
            <ProfilePassword
              errors={errors}
              isEditingPassword={isEditingPassword}
              register={register}
              setIsEditingPassword={setIsEditingPassword}
              user={user}
              watch={watch}
            />
          </div>
        )}
        {(isEditingName ||
          isEditingPassword ||
          avatarInputRef.current?.value) && (
          <div className='w-full flex flex-row items-center justify-end gap-2.25'>
            <button
              className='text-xl text-[#CED4DA] px-4.25 py-2.25'
              type='button'
              onClick={handleCancel}
            >
              {t('cancel')}
            </button>
            <button
              className='text-2xl px-4.25 py-2.25 bg-[#E31221] rounded-md leading-[150%]'
              type='submit'
            >
              {t('save_changes')}
            </button>
          </div>
        )}
      </form>
    </PageLayout>
  );
};

export default Profile;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const messages = await loadMessages(locale!);
  return { props: { messages } };
}
