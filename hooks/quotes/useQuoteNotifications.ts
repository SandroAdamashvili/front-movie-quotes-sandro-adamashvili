import {
  getNotifications,
  readAllNotifications,
  readNotification,
} from '@/services/http';
import { useEcho } from '@laravel/echo-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';
import { QuoteModal } from '@/types/props';
import { QUERY_KEYS } from '@/config/queryKeys';
import relativeTime from 'dayjs/plugin/relativeTime';
import dayjs from 'dayjs';
import { Notification } from '@/types/dataTypes';
import { useTranslations } from 'next-intl';

export const useQuoteNotifications = (id: string) => {
  const t = useTranslations('common.notifications');
  const queryClient = useQueryClient();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [quoteModal, setQuoteModal] = useState<QuoteModal>({
    modal: null,
    id: null,
  });

  const { data } = useQuery({
    queryKey: QUERY_KEYS.notifications(id),
    queryFn: () => getNotifications(id),
  });

  const { mutate: markRead } = useMutation({
    mutationFn: readNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.notifications(id) });
    },
  });

  const { mutate: markAllRead } = useMutation({
    mutationFn: readAllNotifications,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.notifications(id) });
    },
  });

  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (data) {
      setNotifications(data);
    }
  }, [data]);

  const handleNotified = useCallback((event: Notification) => {
    if (!event?.id) return;
    setNotifications((prev) => {
      if (prev.some((n) => n.id === event.id)) return prev;
      return [event, ...prev];
    });
  }, []);

  useEcho(`notifications.${id}`, '.QuoteNotification', handleNotified);

  const handleQuoteModalClose = () => {
    setQuoteModal({ modal: null, id: null });
  };

  dayjs.extend(relativeTime);

  return {
    notificationsOpen,
    setNotificationsOpen,
    quoteModal,
    setQuoteModal,
    markRead,
    markAllRead,
    notifications,
    handleQuoteModalClose,
    t,
  };
};
