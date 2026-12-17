import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('en', 'horaires');

export default function Page() {
  return <TopicPage locale="en" slug="horaires" />;
}
