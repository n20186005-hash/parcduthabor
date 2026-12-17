import TopicPage, { topicMetadata } from '@/components/TopicPage';

export const metadata = topicMetadata('it', 'que-faire-a-rennes');

export default function Page() {
  return <TopicPage locale="it" slug="que-faire-a-rennes" />;
}
