import { Card, CardContent } from '@/components/ui/card';

export default function FeedSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-4 space-y-2 animate-pulse">
            <div className="h-4 w-1/3 bg-gray-300 rounded dark:bg-gray-700" />
            <div className="h-5 w-full bg-gray-200 rounded dark:bg-gray-600" />
            <div className="h-5 w-5/6 bg-gray-200 rounded dark:bg-gray-600" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
