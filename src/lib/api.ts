export async function fetchFeeds(cursor?: string) {
  const params = cursor ? `?cursor=${encodeURIComponent(cursor)}` : '';
  const res = await fetch(`/api/feeds${params}`);

  if (!res.ok) {
    throw new Error('Failed to fetch feeds');
  }

  return res.json();
}
