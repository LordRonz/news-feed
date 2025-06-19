import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import type { FeedItem as FeedItemType } from '@/types/feed';
import FeedItem from '@/components/feed/feed-item';

const meta: Meta<typeof FeedItem> = {
  component: FeedItem,
  title: 'Feed/FeedItem',
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof FeedItem>;

const sampleFeed: FeedItemType = {
  id: '1',
  content: `This is a sample post. You can write multiline content here and it will look just like a real one.

Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
  created_time: Math.floor(Date.now() / 1000) - 3600,
  author: {
    id: 'user_123',
    name: 'John Doe',
  },
  reactions: {
    likes: 42,
    haha: 13,
  },
};

export const Default: Story = {
  args: {
    item: sampleFeed,
  },
};
