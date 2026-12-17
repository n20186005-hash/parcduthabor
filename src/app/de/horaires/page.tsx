import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('de', 'horaires');

export default function Page() {
  return <TopicPage locale="de" slug="horaires" />;
}
