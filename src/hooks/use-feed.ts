import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchFeeds } from '@/lib/api';
import type { FeedItem } from '@/types/feed';

interface FeedResponse {
  results: FeedItem[];
  pagination: {
    next_cursor?: string;
    size: number;
  };
}

export const useFeed = () =>
  useInfiniteQuery<FeedResponse>({
    queryKey: ['feeds'],
    queryFn: ({ pageParam }) => fetchFeeds(pageParam as string),
    getNextPageParam: (lastPage) =>
      lastPage.pagination.next_cursor ?? undefined,
    initialPageParam: undefined,
  });
