import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('en', 'acces');

export default function Page() {
  return <TopicPage locale="en" slug="acces" />;
}
