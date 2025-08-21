import { Notification } from '@/types/dataTypes';
import Image from 'next/image';
import { FC } from 'react';
import ViewQuoteModal from './ViewQuoteModal';
import EditQuoteModal from './EditQuoteModal';
import dayjs from 'dayjs';
import { useQuoteNotifications } from '@/hooks/quotes/useQuoteNotifications';

const QuoteNotifications: FC<{ id: string }> = (props) => {
  const {
    notificationsOpen,
    setNotificationsOpen,
    quoteModal,
    setQuoteModal,
    markRead,
    markAllRead,
    notifications,
    handleQuoteModalClose,
  } = useQuoteNotifications(props.id);

  return (
    <div className='lg:relative'>
      {quoteModal.modal === 'view' && (
        <ViewQuoteModal
          id={`${quoteModal.id}`}
          onClose={handleQuoteModalClose}
          setQuoteModal={setQuoteModal}
        />
      )}
      {quoteModal.modal === 'edit' && (
        <EditQuoteModal
          onClose={handleQuoteModalClose}
          id={`${quoteModal.id}`}
        />
      )}

      <div
        className='relative'
        onClick={() => setNotificationsOpen((prev) => !prev)}
      >
        <button>
          <i className='bi bi-bell lg:text-[2rem] text-2xl leading-0'></i>
        </button>
        {notifications?.filter((item: Notification) => !item.read).length !==
          0 && (
          <div className='h-5 lg:h-6.25 rounded-full bg-[#E33812] absolute -top-1.5 -right-2.5 flex items-center justify-center'>
            <p className='text-sm pt-0.5 lg:text-base px-2 leading-0'>
              {notifications?.filter((item: Notification) => !item.read).length}
            </p>
          </div>
        )}
      </div>

      {notificationsOpen && (
        <>
          <div
            className='fixed inset-0 bg-black/20 lg:bg-transparent z-40'
            onClick={() => setNotificationsOpen(false)}
            onScroll={() => setNotificationsOpen(false)}
          />
          <div className='w-screen h-[calc(100vh-5.25rem)] lg:w-240 lg:max-h-203 flex flex-col gap-6 px-8 py-10 bg-black rounded-xl top-21 lg:top-18 right-0 lg:-right-56.5 fixed lg:absolute z-50'>
            <div className='w-0 h-0 border-l-25 border-r-25 border-b-47 border-transparent border-b-black absolute right-31 md:right-42 lg:right-54 -top-6'></div>
            <div className='flex flex-row justify-between items-center'>
              <h1 className='text-xl sm:text-[2rem] font-medium'>
                Notifications
              </h1>
              <button
                className='sm:text-xl text-sm underline'
                onClick={() => markAllRead()}
              >
                Mark all as read
              </button>
            </div>
            <div className='flex flex-col gap-4 overflow-auto hide-scroll'>
              {notifications &&
                notifications.map((notification: Notification) => (
                  <div
                    key={notification.id}
                    className='flex flex-row gap-6 items-start sm:items-center pl-6 pr-5 py-4.5 border border-[#6C757D80]'
                    onClick={() => {
                      setQuoteModal({
                        modal: 'view',
                        id: notification.quote_id,
                      });
                      setNotificationsOpen(false);
                      if (!notification.read) {
                        markRead(notification.id);
                      }
                    }}
                  >
                    {notification?.actor && (
                      <div className='h-full shrink-0 w-15 md:w-20 flex flex-col items-center justify-between'>
                        <Image
                          src={notification.actor.avatar}
                          alt='notification user avatar'
                          width={80}
                          height={80}
                          className={`w-15 h-15 md:w-20 md:h-20 border-2 shrink-0 ${notification.read ? 'border-transparent' : 'border-[#198754]'} rounded-full`}
                        />
                        <p
                          className={`sm:hidden mt-auto text-[#198754] ${notification.read && 'opacity-0'}`}
                        >
                          New
                        </p>
                      </div>
                    )}
                    <div className='flex flex-col md:gap-1 w-full'>
                      <p className='text-xl'>{notification.actor.name}</p>
                      {notification.type === 'like' ? (
                        <span className='flex flex-row gap-3 items-center'>
                          <i className='bi bi-heart-fill text-[#F3426C] text-2xl pt-1'></i>
                          <p className='md:text-xl'>Reacted to your quote</p>
                        </span>
                      ) : (
                        <span className='flex flex-row gap-3 items-center'>
                          <i className='bi bi-chat-quote text-2xl pt-1'></i>
                          <p className='md:text-xl'>
                            Commented to your movie quote
                          </p>
                        </span>
                      )}
                      <p className='sm:hidden text-nowrap mt-2'>
                        {dayjs(notification.created_at).fromNow()}
                      </p>
                    </div>
                    <div className='hidden h-full sm:flex flex-col gap-1.75 items-end justify-start'>
                      <p className='md:text-xl text-nowrap'>
                        {dayjs(notification.created_at).fromNow()}
                      </p>
                      <p
                        className={`md:text-xl text-[#198754] ${notification.read && 'opacity-0'}`}
                      >
                        New
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default QuoteNotifications;
