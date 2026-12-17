import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('it', 'horaires');

export default function Page() {
  return <TopicPage locale="it" slug="horaires" />;
}
