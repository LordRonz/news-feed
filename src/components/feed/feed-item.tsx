import type { FeedItem as FeedItemType } from '@/types/feed';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Smile, ThumbsUp } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function FeedItem({ item }: { item: FeedItemType }) {
  const { author, content, created_time, reactions } = item;
  const createdAt = new Date(created_time * 1000);
  const timeAgo = formatDistanceToNow(createdAt, { addSuffix: true });

  return (
    <Card className="rounded-2xl shadow-sm border border-gray-200">
      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-9 h-9 bg-muted">
            <AvatarFallback>
              {author.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <p className="font-medium leading-tight">{author.name}</p>
            <span className="text-gray-500 text-xs">{timeAgo}</span>
          </div>
        </div>

        <p className="text-sm text-gray-800 mb-4 whitespace-pre-wrap">
          {content}
        </p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <ThumbsUp className="w-4 h-4" />
            <span>{reactions.likes}</span>
          </div>
          <div className="flex items-center gap-1">
            <Smile className="w-4 h-4" />
            <span>{reactions.haha}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
