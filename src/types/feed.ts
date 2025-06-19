export interface FeedItem {
  id: string;
  content: string;
  created_time: number;
  author: {
    id: string;
    name: string;
  };
  reactions: {
    likes: number;
    haha: number;
  }
}
