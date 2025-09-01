import AddQuoteModal from '@/components/quotes/AddQuoteModal';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import CommentsSection from '@/components/quotes/CommentsSection';
import EditQuoteModal from '@/components/quotes/EditQuoteModal';
import QuoteReactionBar from '@/components/quotes/QuoteReactionBar';
import ViewQuoteModal from '@/components/quotes/ViewQuoteModal';
import PageLayout from '@/components/shared/PageLayout';
import { loadMessages } from '@/services/http';
import { GetStaticPropsContext } from 'next';
import Image from 'next/image';
import { useDashboard } from '@/hooks/dashboard/useDashboard';

const Dashboard = () => {
  const {
    user,
    searchOpen,
    setSearchOpen,
    searchValue,
    setSearchValue,
    quoteModal,
    setQuoteModal,
    data,
    isFetchingNextPage,
    ref,
    handleQuoteModalClose,
  } = useDashboard();

  return (
    <PageLayout
      searchOpen={searchOpen}
      setSearchOpen={setSearchOpen}
      searchValue={searchValue}
      setSearchValue={setSearchValue}
    >
      {quoteModal.modal === 'view' && (
        <ViewQuoteModal
          id={`${quoteModal.id}`}
          onClose={handleQuoteModalClose}
          setQuoteModal={setQuoteModal}
        />
      )}
      {quoteModal.modal === 'add' && (
        <AddQuoteModal onClose={handleQuoteModalClose} />
      )}
      {quoteModal.modal === 'edit' && (
        <EditQuoteModal
          onClose={handleQuoteModalClose}
          id={`${quoteModal.id}`}
        />
      )}
      <div className='w-full flex flex-col items-center'>
        <div className='w-full lg:max-w-234.5 flex flex-col lg:gap-5.5'>
          <DashboardHeader
            searchOpen={searchOpen}
            setSearchOpen={setSearchOpen}
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            openAddQuoteModal={() => setQuoteModal({ modal: 'add' })}
          />
          <div className='flex flex-col lg:gap-12 gap-8'>
            {data?.pages.map((page, i) => (
              <div key={i} className='flex flex-col lg:gap-12 gap-8'>
                {page.data.map((quote: any) => (
                  <div
                    key={quote.id}
                    className='flex flex-col px-8.75 py-7 lg:p-6 bg-[#11101A] rounded-xl'
                  >
                    <div className='flex flex-row gap-4 items-center text-base sm:text-xl mb-4'>
                      <Image
                        src={quote?.movie.user.avatar || ''}
                        alt='user avatar'
                        width={60}
                        height={60}
                        className='rounded-full w-10 h-10 sm:w-15 sm:h-15'
                      />
                      <p>{quote?.movie.user.name}</p>
                    </div>
                    <span className='sm:text-xl mb-7'>
                      {quote?.text} movie -{' '}
                      <span className='text-[#DDCCAA] font-medium'>
                        {quote?.movie.title} ({quote?.movie.release_year})
                      </span>
                    </span>
                    <Image
                      src={quote?.image}
                      alt='quote image'
                      width={890}
                      height={500}
                      className='w-full h-50 sm:w-222.5 sm:h-125 object-cover rounded-[0.625rem] mb-6'
                    />
                    <QuoteReactionBar quote={quote} />
                    <div className='w-full border-t border-[#EFEFEF4D] my-4 sm:my-6' />
                    <CommentsSection quote={quote} user={user} />
                  </div>
                ))}
              </div>
            ))}

            <div ref={ref} className='h-10'>
              {isFetchingNextPage && <p>Loading more...</p>}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Dashboard;

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  const messages = await loadMessages(locale!);
  return { props: { messages } };
}
