'use client';

import { useEffect, useRef, useState } from 'react';
import { useFeed } from '@/hooks/use-feed';
import FeedItem from '@/components/feed/feed-item';
import FeedSkeleton from '@/components/feed/feed-skeleton';
import { Button } from '@/components/ui/button';
import { useInView } from 'react-intersection-observer';

export default function FeedPage() {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useFeed();

  const [hasNewFeed, setHasNewFeed] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);
  const { ref, inView, entry } = useInView({
    threshold: 0,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    if (eventSourceRef.current) return;

    const eventSource = new EventSource('http://localhost:8080/events');
    eventSourceRef.current = eventSource;

    eventSource.onmessage = (event) => {
      try {
        const feed = JSON.parse(event.data);
        setHasNewFeed(true);
      } catch (err) {
        console.error('Failed to parse SSE event', err);
      }
    };

    eventSource.onerror = () => {
      console.warn('SSE connection error. Attempting reconnect...');
      eventSource.close();
      eventSourceRef.current = null;
      setTimeout(() => {
        eventSourceRef.current = new EventSource(
          'http://localhost:8080/events',
        );
      }, 2000);
    };

    return () => eventSource.close();
  }, []);

  const handleShowNewFeeds = async () => {
    await refetch();
    setHasNewFeed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) return <FeedSkeleton />;
  if (isError) return <div className="text-red-500">Failed to load feed.</div>;

  return (
    <main className="container max-w-xl py-6 space-y-4">
      {hasNewFeed && (
        <div className="sticky top-4 z-50 flex justify-center">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleShowNewFeeds}
            className="animate-pulse"
          >
            🔄 New posts available — Click to refresh
          </Button>
        </div>
      )}

      {data?.pages.map((page, i) => (
        <div key={i} className="space-y-4">
          {page.results.map((item) => (
            <FeedItem key={item.id} item={item} />
          ))}
        </div>
      ))}

      {hasNextPage && <div ref={ref} className="h-8" />}

      {isFetchingNextPage && (
        <div className="text-center text-muted-foreground">Loading more...</div>
      )}
    </main>
  );
}
