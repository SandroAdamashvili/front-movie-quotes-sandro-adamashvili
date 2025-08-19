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
    <div className='relative'>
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
          <i className='bi bi-bell text-[2rem] leading-0'></i>
        </button>
        {notifications?.filter((item: Notification) => !item.read).length !==
          0 && (
          <div className='h-6.25 rounded-full bg-[#E33812] absolute -top-1.5 -right-2.5 flex items-center justify-center'>
            <p className='px-2'>
              {notifications?.filter((item: Notification) => !item.read).length}
            </p>
          </div>
        )}
      </div>

      {notificationsOpen && (
        <div className='w-240 max-h-203 flex flex-col gap-6 px-8 py-10 bg-black rounded-xl top-18 -right-56.5 absolute z-50'>
          <div className='w-0 h-0 border-l-25 border-r-25 border-b-47 border-transparent border-b-black absolute right-54 -top-6'></div>
          <div className='flex flex-row justify-between items-center'>
            <h1 className='text-[2rem] font-medium'>Notifications</h1>
            <button className='text-xl underline' onClick={() => markAllRead()}>
              Mark all as read
            </button>
          </div>
          <div className='flex flex-col gap-4 overflow-auto hide-scroll'>
            {notifications &&
              notifications.map((notification: Notification) => (
                <div
                  key={notification.id}
                  className='flex flex-row gap-6 items-center pl-6 pr-5 py-4.5 border border-[#6C757D80]'
                  onClick={() => {
                    setQuoteModal({ modal: 'view', id: notification.quote_id });
                    setNotificationsOpen(false);
                    if (!notification.read) {
                      markRead(notification.id);
                    }
                  }}
                >
                  {notification?.actor && (
                    <Image
                      src={notification.actor.avatar}
                      alt='notification user avatar'
                      width={80}
                      height={80}
                      className={`w-20 h-20 border-2 ${notification.read ? 'border-transparent' : 'border-[#198754]'} rounded-full`}
                    />
                  )}
                  <div className='flex flex-col gap-1 w-full'>
                    <p className='text-xl'>{notification.actor.name}</p>
                    {notification.type === 'like' ? (
                      <span className='flex flex-row gap-3 items-center'>
                        <i className='bi bi-heart-fill text-[#F3426C] text-2xl pt-1'></i>
                        <p className='text-xl'>Reacted to your quote</p>
                      </span>
                    ) : (
                      <span className='flex flex-row gap-3 items-center'>
                        <i className='bi bi-chat-quote text-2xl pt-1'></i>
                        <p className='text-xl'>Commented to your movie quote</p>
                      </span>
                    )}
                  </div>
                  <div className='h-full flex flex-col gap-1.75 items-end justify-start'>
                    <p className='text-xl text-nowrap'>
                      {dayjs(notification.created_at).fromNow()}
                    </p>
                    <p
                      className={`text-xl text-[#198754] ${notification.read && 'opacity-0'}`}
                    >
                      New
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuoteNotifications;
