import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('it', 'roseraie');

export default function Page() {
  return <TopicPage locale="it" slug="roseraie" />;
}
