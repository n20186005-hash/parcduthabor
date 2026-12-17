import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('de', 'roseraie');

export default function Page() {
  return <TopicPage locale="de" slug="roseraie" />;
}
