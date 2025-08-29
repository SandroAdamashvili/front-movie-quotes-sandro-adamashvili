import MainButton from '@/components/shared/MainButton';
import { FC } from 'react';
import Gendalf from '@/public/assets/gendalf.svg';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useUser } from '@/store/UserContext';
import { GetStaticPropsContext } from 'next';
import { loadMessages } from '@/services/http';
import { useTranslations } from 'next-intl';

const Custom403: FC = () => {
  const t = useTranslations('common');
  const router = useRouter();
  const { isVerified } = useUser();

  const handleGoBack = () => {
    if (isVerified) {
      router.push('/dashboard');
    } else {
      router.push('/');
    }
  };

  return (
    <div className='flex flex-col items-center justify-center h-screen text-center px-16'>
      <Image src={Gendalf} alt='Gendalf' />
      <h1 className='text-2xl sm:text-5xl font-bold mb-4'>
        You shall not pass!
      </h1>
      <p className='mb-8 sm:mb-12 sm:text-2xl'>{t('error_403')}</p>
      <span>
        <MainButton btnText={t('return_home')} onClick={handleGoBack} />
      </span>
    </div>
  );
};

export default Custom403;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const messages = await loadMessages(locale!);
  return { props: { messages } };
}
