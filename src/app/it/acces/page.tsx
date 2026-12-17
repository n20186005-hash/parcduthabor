import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('it', 'acces');

export default function Page() {
  return <TopicPage locale="it" slug="acces" />;
}
