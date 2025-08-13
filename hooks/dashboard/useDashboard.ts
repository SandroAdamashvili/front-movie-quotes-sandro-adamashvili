import { QUERY_KEYS } from '@/config/queryKeys';
import { getQuotes } from '@/services/http';
import { useUser } from '@/store/UserContext';
import { QuoteModal } from '@/types/props';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useDebounce } from 'use-debounce';

export const useDashboard = () => {
  const { locale } = useRouter();
  const { user } = useUser();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [quoteModal, setQuoteModal] = useState<QuoteModal>({
    modal: null,
    id: null,
  });

  const [debouncedSearch] = useDebounce(searchValue, 500);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: QUERY_KEYS.quotes(locale as string, debouncedSearch),
      queryFn: ({ pageParam = 1 }) =>
        getQuotes(locale as string, pageParam, debouncedSearch),
      getNextPageParam: (lastPage) => {
        return lastPage.meta?.current_page < lastPage.meta?.last_page
          ? lastPage.meta.current_page + 1
          : undefined;
      },
      initialPageParam: 1,
    });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const handleQuoteModalClose = () => {
    setQuoteModal({ modal: null, id: null });
  };

  return {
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
  };
};
