import FeedList from '@/components/feed/feed-list';

export default function FeedPage() {
  return (
    <main className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">News Feed</h1>
      <FeedList />
    </main>
  );
}
