import PageLayout from '@/components/shared/PageLayout';
import { loadMessages } from '@/services/http';
import { GetStaticPropsContext } from 'next';

const Dashboard = () => {
  return (
    <PageLayout>
      <h1>Hello</h1>
    </PageLayout>
  );
};

export default Dashboard;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const messages = await loadMessages(locale!);
  return { props: { messages } };
}
