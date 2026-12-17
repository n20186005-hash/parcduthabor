import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('en', 'roseraie');

export default function Page() {
  return <TopicPage locale="en" slug="roseraie" />;
}
